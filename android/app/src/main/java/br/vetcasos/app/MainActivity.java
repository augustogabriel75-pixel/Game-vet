package br.vetcasos.app;

import android.app.Activity;
import android.graphics.Color;
import android.os.Bundle;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/** Tela única: carrega o jogo VetCasos (www/index.html) num WebView. */
public class MainActivity extends Activity {

    private WebView web;
    private Narrador narrador;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(Color.parseColor("#0d2b52"));

        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#0d2b52"));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true); // guarda recorde e preferências
        s.setMediaPlaybackRequiresUserGesture(false);
        web.setWebViewClient(new WebViewClient());
        narrador = new Narrador(this);
        web.addJavascriptInterface(narrador, "AndroidTTS");
        setContentView(web);

        if (state != null) {
            web.restoreState(state);
        } else {
            web.loadUrl("file:///android_asset/index.html");
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onPause() {
        super.onPause();
        web.onPause();
        if (narrador != null) narrador.parar();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (narrador != null) narrador.desligar();
        super.onDestroy();
    }
}
