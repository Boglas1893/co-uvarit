package cz.boglas.couvarit;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.os.Bundle;
import android.provider.AlarmClock;
import android.webkit.*;
import android.widget.Toast;
import android.view.ViewGroup;
import android.widget.FrameLayout;
import java.io.ByteArrayInputStream;
import java.io.IOException;

public final class MainActivity extends Activity {
    private static final String SITE = "https://appassets.androidplatform.net/";
    private WebView web;

    @Override public void onCreate(Bundle saved) {
        super.onCreate(saved);
        FrameLayout root = new FrameLayout(this);
        root.setFitsSystemWindows(true);
        web = new WebView(this);
        root.addView(web, new FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        setContentView(root);
        WebSettings settings = web.getSettings();
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        // No network permission. Only serve bundled assets from this local origin.
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                String url = request.getUrl().toString();
                if (url.startsWith(SITE)) {
                    String name = url.substring(SITE.length());
                    if (name.matches("[a-z0-9]+\\.(html|js|css|svg|png|webmanifest)")) {
                        try {
                            String mime = name.endsWith(".js") ? "text/javascript" :
                                name.endsWith(".css") ? "text/css" :
                                name.endsWith(".svg") ? "image/svg+xml" :
                                name.endsWith(".png") ? "image/png" :
                                name.endsWith(".webmanifest") ? "application/manifest+json" : "text/html";
                            return new WebResourceResponse(mime, "UTF-8", getAssets().open(name));
                        } catch (IOException ignored) { }
                    }
                }
                return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                    null, new ByteArrayInputStream(new byte[0]));
            }

            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                String target = request.getUrl().toString();
                if (request.isForMainFrame() && request.hasGesture() &&
                    (SITE + "index.html").equals(view.getUrl()) &&
                    target.matches("couvarit://timer/[1-9][0-9]{0,2}")) {
                    int minutes = Integer.parseInt(request.getUrl().getLastPathSegment());
                    if (minutes <= 240) startClock(minutes);
                }
                return true;
            }
        });
        web.loadUrl(SITE + "index.html");
    }

    private void startClock(int minutes) {
        Intent timer = new Intent(AlarmClock.ACTION_SET_TIMER)
            .putExtra(AlarmClock.EXTRA_LENGTH, minutes * 60)
            .putExtra(AlarmClock.EXTRA_MESSAGE, "Co uvařit")
            .putExtra(AlarmClock.EXTRA_SKIP_UI, true);
        try {
            startActivity(timer);
            Toast.makeText(this, "Odesláno do Hodin · " + minutes + " min", Toast.LENGTH_SHORT).show();
        } catch (ActivityNotFoundException | SecurityException ex) {
            Toast.makeText(this, "Hodiny nelze spustit. Nastav ručně " + minutes + " min.", Toast.LENGTH_LONG).show();
        }
    }

    @Override public void onBackPressed() {
        web.evaluateJavascript("(function(){const m=document.querySelector('dialog[open]');if(!m)return false;m.close();return true})()", value -> {
            if (!"true".equals(value)) finish();
        });
    }
}
