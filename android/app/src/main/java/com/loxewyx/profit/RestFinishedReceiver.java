package com.loxewyx.profit;

import android.app.AlarmManager;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.media.AudioAttributes;
import android.net.Uri;
import android.os.Build;

import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;

/**
 * Plays the rest-finished sound even when the app is in the background.
 * The alarm is scheduled when a rest starts and cancelled when it is skipped.
 */
public class RestFinishedReceiver extends BroadcastReceiver {
    static final String CHANNEL_ID = "profit-rest-finished-sound-v1";
    private static final int ALARM_ID = 4210;
    private static final int NOTIFICATION_ID = 4211;
    private static final String EXTRA_LANGUAGE = "language";

    private static PendingIntent alarmIntent(Context context, String language) {
        Intent intent = new Intent(context, RestFinishedReceiver.class);
        intent.putExtra(EXTRA_LANGUAGE, language == null ? "" : language);
        return PendingIntent.getBroadcast(
            context,
            ALARM_ID,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
    }

    static void schedule(Context context, long delayMs, String language) {
        AlarmManager manager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (manager == null) return;
        long triggerAt = System.currentTimeMillis() + Math.max(0, delayMs);
        PendingIntent pending = alarmIntent(context, language);
        boolean canExact = Build.VERSION.SDK_INT < Build.VERSION_CODES.S || manager.canScheduleExactAlarms();
        try {
            if (canExact) {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    manager.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAt, pending);
                } else {
                    manager.setExact(AlarmManager.RTC_WAKEUP, triggerAt, pending);
                }
            } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                manager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAt, pending);
            } else {
                manager.set(AlarmManager.RTC_WAKEUP, triggerAt, pending);
            }
        } catch (SecurityException ignored) {
            // Without exact alarm access, fall back to an inexact alarm.
            manager.set(AlarmManager.RTC_WAKEUP, triggerAt, pending);
        }
    }

    static void cancel(Context context) {
        AlarmManager manager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (manager != null) {
            PendingIntent pending = alarmIntent(context, "");
            manager.cancel(pending);
            pending.cancel();
        }
        NotificationManager notificationManager =
            (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (notificationManager != null) notificationManager.cancel(NOTIFICATION_ID);
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        String language = intent == null ? "" : intent.getStringExtra(EXTRA_LANGUAGE);
        if (language == null || language.isEmpty()) {
            language = java.util.Locale.getDefault().getLanguage();
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU
            && ContextCompat.checkSelfPermission(context, android.Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            return;
        }
        if (!NotificationManagerCompat.from(context).areNotificationsEnabled()) return;
        NotificationManager manager =
            (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (manager == null) return;

        Uri sound = Uri.parse(
            "android.resource://" + context.getPackageName() + "/" + R.raw.rest_finished
        );
        String title = NotificationLanguage.text(
            language, "Descanso terminado", "Descans finalitzat", "Rest finished"
        );
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                CHANNEL_ID,
                title,
                NotificationManager.IMPORTANCE_HIGH
            );
            channel.setDescription(NotificationLanguage.text(
                language,
                "Aviso con sonido cuando acaba el descanso entre series",
                "Avís amb so quan acaba el descans entre sèries",
                "Sound alert when the rest between sets ends"
            ));
            channel.setShowBadge(false);
            channel.enableVibration(true);
            channel.setSound(
                sound,
                new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_NOTIFICATION)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                    .build()
            );
            manager.createNotificationChannel(channel);
        }

        Intent launchIntent = context.getPackageManager().getLaunchIntentForPackage(context.getPackageName());
        PendingIntent contentIntent = launchIntent == null ? null : PendingIntent.getActivity(
            context,
            ALARM_ID,
            launchIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, CHANNEL_ID)
            .setSmallIcon(R.drawable.ic_stat_profit)
            .setLargeIcon(NotificationBranding.appIcon(context))
            .setContentTitle(title)
            .setContentText(NotificationLanguage.text(
                language,
                "Ya puedes hacer la siguiente serie.",
                "Ja pots fer la següent sèrie.",
                "You can start your next set."
            ))
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)
            .setSound(sound);
        if (contentIntent != null) builder.setContentIntent(contentIntent);
        manager.notify(NOTIFICATION_ID, builder.build());
    }
}
