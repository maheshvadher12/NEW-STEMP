package com.rudraksh.stampregister;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(WaSendPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
