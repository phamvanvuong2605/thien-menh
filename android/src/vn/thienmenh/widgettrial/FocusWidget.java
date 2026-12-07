package vn.thienmenh.widgettrial;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.widget.RemoteViews;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import org.json.JSONObject;

public class FocusWidget extends AppWidgetProvider {
    static final String OPEN = "vn.thienmenh.widgettrial.OPEN_WIDGET";
    private static final String REFRESH = "vn.thienmenh.widgettrial.REFRESH_WIDGET";
    private static final DateTimeFormatter CLOCK = DateTimeFormatter.ofPattern("HH:mm");

    @Override public void onReceive(Context context, Intent intent) {
        String action = intent.getAction();
        if (REFRESH.equals(action) || Intent.ACTION_BOOT_COMPLETED.equals(action)
                || Intent.ACTION_TIME_CHANGED.equals(action) || Intent.ACTION_TIMEZONE_CHANGED.equals(action)
                || Intent.ACTION_MY_PACKAGE_REPLACED.equals(action)) {
            refresh(context);
        } else {
            super.onReceive(context, intent);
        }
    }

    @Override public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        refresh(context);
    }

    @Override public void onDisabled(Context context) {
        context.getSystemService(AlarmManager.class).cancel(alarmIntent(context));
    }

    @Override public void onAppWidgetOptionsChanged(Context context, AppWidgetManager manager,
            int id, android.os.Bundle options) {
        refresh(context);
    }

    static void refresh(Context context) {
        AppWidgetManager manager = context.getSystemService(AppWidgetManager.class);
        int[] ids = manager.getAppWidgetIds(new ComponentName(context, FocusWidget.class));
        if (ids.length == 0) return;

        ZoneId zone = ZoneId.systemDefault();
        long now = System.currentTimeMillis();
        LocalDate day = Instant.ofEpochMilli(now).atZone(zone).toLocalDate();
        long nextUpdate = day.plusDays(1).atStartOfDay(zone).toInstant().toEpochMilli();
        JSONObject record = TrialStore.readProjection(context);
        JSONObject snapshot = record.optJSONObject("widget");
        JSONObject days = snapshot == null ? null : snapshot.optJSONObject("days");
        JSONObject current = days == null ? null : days.optJSONObject(day.toString());
        JSONObject timer = snapshot == null ? null : snapshot.optJSONObject("timer");

        String title = "Tạo hồ sơ thử";
        String status = "Sẵn sàng ghi việc";
        String progress = "Hôm nay · 0 việc xong · 0 phút";
        String button = "Mở Thiên Mệnh";
        String kind = "tasks";
        String task = "";

        if (snapshot != null && snapshot.optBoolean("profile")) {
            title = "Chưa có việc cần làm";
            status = "Sẵn sàng tập trung";
            button = "Mở Sổ hành trình";
            if (current == null) {
                title = "Mở Sổ để cập nhật";
                progress = "Hôm nay · Đang chờ cập nhật";
            } else {
                task = current.optString("task");
                progress = "Hôm nay · " + current.optInt("done") + " việc xong · "
                        + (current.optBoolean("estimated") ? "≥ " : "") + current.optInt("focus") + " phút";
                if (!task.isEmpty()) {
                    title = current.optString("title");
                    button = "Bắt đầu · " + current.optInt("minutes", 25) + " phút";
                    kind = "start";
                }
            }
        }

        if (timer != null) {
            boolean rest = "rest".equals(timer.optString("phase"));
            String phase = rest ? "Tĩnh dưỡng" : "Bế quan";
            title = timer.optString("title");
            if (title.isEmpty()) title = phase;
            long end = timer.optLong("end");
            String timerStatus = timer.optString("status");
            kind = "focus";
            task = "";
            if ("running".equals(timerStatus) && timer.optBoolean("live")
                    && now >= timer.optLong("at") && now < end) {
                status = (rest ? "Đang nghỉ" : "Đang tập trung") + " · đến "
                        + CLOCK.format(Instant.ofEpochMilli(end).atZone(zone));
                button = "Về phiên";
                nextUpdate = Math.min(nextUpdate, end);
            } else if ("paused".equals(timerStatus)) {
                status = "Đã tạm dừng";
                button = "Về phiên";
            } else if (rest) {
                status = "Mở để kiểm tra kỳ nghỉ";
                button = "Về phiên";
            } else {
                status = "Chờ xác nhận thời gian";
                button = "Mở phiên";
            }
        }

        RemoteViews view = new RemoteViews(context.getPackageName(), R.layout.focus_widget);
        view.setTextViewText(R.id.task_title, title);
        view.setTextViewText(R.id.session_status, status);
        view.setTextViewText(R.id.daily_progress, progress);
        view.setTextViewText(R.id.action, button);
        Uri route = new Uri.Builder().scheme("thienmenh").authority("widget")
                .appendPath(kind).appendQueryParameter("task", task)
                .appendQueryParameter("day", day.toString())
                .appendQueryParameter("revision", record.optString("revision")).build();
        Intent open = new Intent(context, MainActivity.class).setAction(OPEN).setData(route);
        view.setOnClickPendingIntent(R.id.action,
                PendingIntent.getActivity(context, 0, open, PendingIntent.FLAG_IMMUTABLE));
        manager.updateAppWidget(ids, view);
        context.getSystemService(AlarmManager.class).setAndAllowWhileIdle(
                AlarmManager.RTC, nextUpdate, alarmIntent(context));
    }

    private static PendingIntent alarmIntent(Context context) {
        Intent intent = new Intent(context, FocusWidget.class).setAction(REFRESH);
        return PendingIntent.getBroadcast(context, 0, intent, PendingIntent.FLAG_IMMUTABLE);
    }
}
