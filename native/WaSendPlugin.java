package com.rudraksh.stampregister;

import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import androidx.core.content.FileProvider;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;

/**
 * Opens WhatsApp straight on the customer's chat with the bill PDF attached and the message typed.
 * The person only has to press Send inside WhatsApp.
 */
@CapacitorPlugin(name = "WaSend")
public class WaSendPlugin extends Plugin {

    @PluginMethod
    public void send(PluginCall call) {
        String phone = call.getString("phone", "");
        String path = call.getString("path", "");
        String text = call.getString("text", "");
        String mime = call.getString("mime", "application/pdf");
        if (phone.isEmpty() || path.isEmpty()) {
            call.reject("phone and path are required");
            return;
        }
        try {
            File file = new File(path.replace("file://", ""));
            Uri uri = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", file);
            String[] packages = new String[] { "com.whatsapp", "com.whatsapp.w4b" };
            for (String pkg : packages) {
                try {
                    Intent intent = new Intent(Intent.ACTION_SEND);
                    intent.setType(mime);
                    intent.putExtra(Intent.EXTRA_STREAM, uri);
                    intent.putExtra(Intent.EXTRA_TEXT, text);
                    intent.putExtra("jid", phone + "@s.whatsapp.net");
                    intent.setPackage(pkg);
                    intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                    getContext().startActivity(intent);
                    call.resolve();
                    return;
                } catch (ActivityNotFoundException e) {
                    // this WhatsApp flavour is not installed, try the next one
                }
            }
            call.reject("WhatsApp is not installed");
        } catch (Exception e) {
            call.reject("Could not open WhatsApp: " + e.getMessage());
        }
    }
}
