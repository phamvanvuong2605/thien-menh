package vn.thienmenh.widgettrial;

import android.content.Context;
import android.util.AtomicFile;
import android.util.Log;
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.UUID;
import org.json.JSONException;
import org.json.JSONObject;

final class TrialStore {
    private static final String TAG = "ThienMenh";
    private static JSONObject cached;

    private static AtomicFile file(Context context) {
        return new AtomicFile(new File(context.getFilesDir(), "journey.json"));
    }

    private static JSONObject load(Context context) {
        if (cached != null) return cached;
        try {
            cached = new JSONObject(new String(file(context).readFully(), StandardCharsets.UTF_8));
        } catch (FileNotFoundException missing) {
            cached = new JSONObject();
        } catch (IOException | JSONException error) {
            Log.e(TAG, "Cannot read the local trial save", error);
            return null;
        }
        return cached;
    }

    static synchronized String readSave(Context context) {
        JSONObject record = load(context);
        return record == null ? "!" : record.optString("save", null);
    }

    static synchronized JSONObject readProjection(Context context) {
        JSONObject record = load(context);
        return record == null ? new JSONObject() : record;
    }

    static synchronized boolean writeSave(Context context, String raw, String projection) {
        try {
            return commit(context, new JSONObject()
                    .put("save", raw)
                    .put("revision", UUID.randomUUID().toString())
                    .put("widget", new JSONObject(projection)));
        } catch (JSONException error) {
            Log.e(TAG, "Cannot encode widget state", error);
            return false;
        }
    }

    static synchronized boolean refreshSnapshot(Context context, String projection) {
        JSONObject record = load(context);
        if (record == null || !record.has("save")) return false;
        JSONObject previous = record.optJSONObject("widget");
        if (previous != null && previous.toString().equals(projection)) return false;
        try {
            return commit(context, new JSONObject()
                    .put("save", record.getString("save"))
                    .put("revision", record.getString("revision"))
                    .put("widget", new JSONObject(projection)));
        } catch (JSONException error) {
            Log.e(TAG, "Cannot refresh widget state", error);
            return false;
        }
    }

    private static boolean commit(Context context, JSONObject record) {
        AtomicFile file = file(context);
        FileOutputStream stream = null;
        try {
            stream = file.startWrite();
            stream.write(record.toString().getBytes(StandardCharsets.UTF_8));
            file.finishWrite(stream);
            cached = record;
            return true;
        } catch (IOException error) {
            if (stream != null) file.failWrite(stream);
            Log.e(TAG, "Cannot commit the trial save", error);
            return false;
        }
    }
}
