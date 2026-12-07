package vn.thienmenh.widgettrial;

import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.content.ActivityNotFoundException;
import android.content.ComponentName;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.net.URLConnection;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import java.util.concurrent.atomic.AtomicReference;
import org.json.JSONException;
import org.json.JSONObject;

public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String ORIGIN = "https://" + HOST;
    private static final String CSP = "default-src 'self'; script-src 'self'; "
            + "style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; "
            + "frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'";
    private static final int IMPORT = 1;
    private static final int EXPORT = 2;
    private final AtomicReference<String> route = new AtomicReference<>("null");
    private ValueCallback<Uri[]> importTarget;
    private String pendingExport;
    private WebView web;

    @Override public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        acceptRoute(getIntent());
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(17, 26, 23));
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        if ((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0) {
            WebView.setWebContentsDebuggingEnabled(true);
        }
        web.addJavascriptInterface(new Bridge(), "ThienMenhAndroid");
        web.setWebViewClient(new OfflineClient());
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback,
                    FileChooserParams params) {
                if (importTarget != null) importTarget.onReceiveValue(null);
                importTarget = callback;
                Intent pick = new Intent(Intent.ACTION_OPEN_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                try {
                    startActivityForResult(pick, IMPORT);
                } catch (ActivityNotFoundException missing) {
                    importTarget.onReceiveValue(null);
                    importTarget = null;
                    toast("Không tìm thấy trình chọn tệp.");
                }
                return true;
            }
        });
        setContentView(web);
        web.loadUrl(ORIGIN + "/");
    }

    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        if (acceptRoute(intent)) {
            web.evaluateJavascript("window.dispatchEvent(new Event('thien-menh-widget'))", null);
        }
    }

    private boolean acceptRoute(Intent intent) {
        Uri data = intent.getData();
        ComponentName component = intent.getComponent();
        if (!FocusWidget.OPEN.equals(intent.getAction()) || data == null || component == null
                || !getClass().getName().equals(component.getClassName())
                || !"thienmenh".equals(data.getScheme()) || !"widget".equals(data.getAuthority())) return false;
        String kind = data.getLastPathSegment();
        if (!"focus".equals(kind) && !"tasks".equals(kind) && !"start".equals(kind)) return false;
        try {
            route.set(new JSONObject().put("kind", kind)
                    .put("task", data.getQueryParameter("task"))
                    .put("day", data.getQueryParameter("day"))
                    .put("revision", data.getQueryParameter("revision")).toString());
            setIntent(new Intent(Intent.ACTION_MAIN));
            return true;
        } catch (JSONException invalid) {
            return false;
        }
    }

    @Override protected void onResume() {
        super.onResume();
        web.onResume();
        FocusWidget.refresh(this);
    }

    @Override protected void onPause() {
        web.onPause();
        super.onPause();
    }

    @Override public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else moveTaskToBack(true);
    }

    @Override protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (request == IMPORT && importTarget != null) {
            importTarget.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
            importTarget = null;
        }
        if (request == EXPORT) {
            String raw = pendingExport;
            pendingExport = null;
            if (raw == null || result != RESULT_OK || data == null || data.getData() == null) return;
            try (OutputStream output = getContentResolver().openOutputStream(data.getData())) {
                if (output == null) throw new IOException("No output stream");
                output.write(raw.getBytes(StandardCharsets.UTF_8));
                toast("Đã xuất bản sao hồ sơ thử.");
            } catch (IOException | SecurityException error) {
                Log.w("ThienMenh", "Cannot export the selected document", error);
                toast("Không thể ghi bản sao tại vị trí đã chọn.");
            }
        }
    }

    @Override protected void onDestroy() {
        if (importTarget != null) importTarget.onReceiveValue(null);
        web.removeJavascriptInterface("ThienMenhAndroid");
        setContentView(new android.widget.FrameLayout(this));
        web.destroy();
        super.onDestroy();
    }

    private void toast(String message) {
        Toast.makeText(this, message, Toast.LENGTH_LONG).show();
    }

    private final class Bridge {
        @JavascriptInterface public String readSave() {
            return TrialStore.readSave(MainActivity.this);
        }

        @JavascriptInterface public boolean writeSave(String raw, String projection) {
            if (!TrialStore.writeSave(MainActivity.this, raw, projection)) return false;
            runOnUiThread(() -> FocusWidget.refresh(MainActivity.this));
            return true;
        }

        @JavascriptInterface public void refreshSnapshot(String projection) {
            if (TrialStore.refreshSnapshot(MainActivity.this, projection)) {
                runOnUiThread(() -> FocusWidget.refresh(MainActivity.this));
            }
        }

        @JavascriptInterface public String takeRoute() {
            return route.getAndSet("null");
        }

        @JavascriptInterface public boolean isRevision(String revision) {
            return revision != null && !revision.isEmpty()
                    && revision.equals(TrialStore.readProjection(MainActivity.this).optString("revision"));
        }

        @JavascriptInterface public boolean pinWidget() {
            AppWidgetManager manager = getSystemService(AppWidgetManager.class);
            return manager.isRequestPinAppWidgetSupported()
                    && manager.requestPinAppWidget(new ComponentName(MainActivity.this, FocusWidget.class), null, null);
        }

        @JavascriptInterface public void exportSave(String raw, String name) {
            runOnUiThread(() -> {
                if (pendingExport != null) return;
                pendingExport = raw;
                Intent save = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                        .setType("application/json").putExtra(Intent.EXTRA_TITLE, name);
                try {
                    startActivityForResult(save, EXPORT);
                } catch (ActivityNotFoundException missing) {
                    pendingExport = null;
                    toast("Không tìm thấy trình lưu tệp.");
                }
            });
        }
    }

    private final class OfflineClient extends WebViewClient {
        @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            return !local(request.getUrl()) || !request.isForMainFrame();
        }

        @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            String path = uri.getPath();
            if (!local(uri) || !"GET".equals(request.getMethod()) || path == null) return missing();
            if ("/".equals(path)) path = "/index.html";
            try {
                String mime = mime(path);
                String encoding = mime.startsWith("text/") || mime.equals("application/json") ? "UTF-8" : null;
                return new WebResourceResponse(mime, encoding, 200, "OK",
                        Map.of("Content-Security-Policy", CSP, "X-Content-Type-Options", "nosniff"),
                        getAssets().open("www" + path));
            } catch (IOException error) {
                return missing();
            }
        }

        private boolean local(Uri uri) {
            return "https".equals(uri.getScheme()) && HOST.equals(uri.getHost())
                    && (uri.getPort() == -1 || uri.getPort() == 443) && uri.getUserInfo() == null
                    && uri.getPath() != null && !uri.getPath().contains("\\")
                    && !uri.getPathSegments().contains("..");
        }

        private String mime(String path) {
            if (path.endsWith(".js")) return "text/javascript";
            if (path.endsWith(".css")) return "text/css";
            if (path.endsWith(".svg")) return "image/svg+xml";
            if (path.endsWith(".webp")) return "image/webp";
            if (path.endsWith(".webm")) return "video/webm";
            if (path.endsWith(".woff2")) return "font/woff2";
            if (path.endsWith(".json")) return "application/json";
            if (path.endsWith(".ogg")) return "audio/ogg";
            String mime = URLConnection.guessContentTypeFromName(path);
            return mime != null ? mime : "application/octet-stream";
        }

        private WebResourceResponse missing() {
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                    Map.of(), new ByteArrayInputStream(new byte[0]));
        }
    }
}
