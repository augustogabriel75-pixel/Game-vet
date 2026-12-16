package br.operacaopcto.app;

import android.content.Context;
import android.content.Intent;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.webkit.JavascriptInterface;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Locale;
import java.util.Set;

/**
 * Ponte entre o jogo (JavaScript) e o sintetizador de voz do Android.
 * No JavaScript fica disponível como window.AndroidTTS.
 */
public class Narrador implements TextToSpeech.OnInitListener {

    private static final Locale PT_BR = new Locale("pt", "BR");
    private final Context ctx;
    private final TextToSpeech tts;
    private volatile boolean pronto = false;

    public Narrador(Context ctx) {
        this.ctx = ctx;
        this.tts = new TextToSpeech(ctx, this);
    }

    @Override
    public void onInit(int status) {
        if (status == TextToSpeech.SUCCESS) {
            int r = tts.setLanguage(PT_BR);
            if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) {
                tts.setLanguage(new Locale("pt"));
            }
            pronto = true;
        }
    }

    @JavascriptInterface
    public boolean pronto() {
        return pronto;
    }

    /** Lista as vozes instaladas, em JSON: [{id, name, lang, offline}]. */
    @JavascriptInterface
    public String vozes() {
        JSONArray arr = new JSONArray();
        if (!pronto) return arr.toString();
        try {
            Set<Voice> vs = tts.getVoices();
            if (vs == null) return arr.toString();
            for (Voice v : vs) {
                Set<String> f = v.getFeatures();
                if (f != null && f.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                JSONObject o = new JSONObject();
                o.put("id", v.getName());
                o.put("name", v.getName());
                o.put("lang", v.getLocale().toLanguageTag());
                o.put("offline", !v.isNetworkConnectionRequired());
                arr.put(o);
            }
        } catch (Exception ignored) {
        }
        return arr.toString();
    }

    @JavascriptInterface
    public void falar(String texto, String voz, float velocidade, float tom) {
        if (!pronto) return;
        try {
            Voice escolhida = null;
            if (voz != null && !voz.isEmpty() && tts.getVoices() != null) {
                for (Voice v : tts.getVoices()) {
                    if (v.getName().equals(voz)) { escolhida = v; break; }
                }
            }
            if (escolhida != null) tts.setVoice(escolhida);
            else tts.setLanguage(PT_BR);
            tts.setSpeechRate(velocidade);
            tts.setPitch(tom);
            tts.speak(texto, TextToSpeech.QUEUE_FLUSH, new Bundle(), "operacaopcto");
        } catch (Exception ignored) {
        }
    }

    @JavascriptInterface
    public void parar() {
        try { tts.stop(); } catch (Exception ignored) { }
    }

    /** Abre a tela do sistema para instalar ou gerenciar vozes. */
    @JavascriptInterface
    public void configurar() {
        try {
            Intent i = new Intent("com.android.settings.TTS_SETTINGS");
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(i);
        } catch (Exception e) {
            try {
                Intent i = new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA);
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                ctx.startActivity(i);
            } catch (Exception ignored) {
            }
        }
    }

    public void desligar() {
        try { tts.stop(); tts.shutdown(); } catch (Exception ignored) { }
    }
}
