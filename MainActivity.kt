package com.dayflow.app

import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView

class MainActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val layout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(48, 64, 48, 48)
        }
        val title = TextView(this).apply {
            text = "DayFlow"
            textSize = 30f
        }
        val description = TextView(this).apply {
            text = "Your DayFlow dashboard is ready to open. Your existing PWA remains unchanged."
            textSize = 16f
            setPadding(0, 24, 0, 32)
        }
        val open = Button(this).apply {
            text = "Open DayFlow website"
            setOnClickListener {
                startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://1314jeremy2525.github.io/Dayflow/")))
            }
        }
        layout.addView(title)
        layout.addView(description)
        layout.addView(open)
        setContentView(layout)
    }
}
