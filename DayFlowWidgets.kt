package com.dayflow.app

import android.content.Context
import androidx.glance.GlanceId
import androidx.glance.GlanceModifier
import androidx.glance.action.actionStartActivity
import androidx.glance.appwidget.GlanceAppWidget
import androidx.glance.appwidget.GlanceAppWidgetReceiver
import androidx.glance.appwidget.provideContent
import androidx.glance.background
import androidx.glance.layout.Alignment
import androidx.glance.layout.Column
import androidx.glance.layout.Row
import androidx.glance.layout.Spacer
import androidx.glance.layout.fillMaxSize
import androidx.glance.layout.padding
import androidx.glance.layout.height
import androidx.glance.text.Text
import androidx.glance.text.TextStyle
import androidx.glance.unit.dp
import androidx.glance.unit.sp
import androidx.glance.color.ColorProvider
import androidx.glance.color.Color

private const val DAYFLOW_URL = "https://1314jeremy2525.github.io/Dayflow/"

class CompactDayFlowWidget : GlanceAppWidget() {
    override suspend fun provideGlance(context: Context, id: GlanceId) {
        provideContent {
            Column(
                modifier = GlanceModifier.fillMaxSize()
                    .background(ColorProvider(Color(0xFF171923), Color(0xFF171923)))
                    .padding(14.dp),
                verticalAlignment = Alignment.Vertical.CenterVertically
            ) {
                Text("DAYFLOW", style = TextStyle(fontSize = 12.sp))
                Spacer(GlanceModifier.height(6.dp))
                Text("Your day, in focus", style = TextStyle(fontSize = 18.sp))
                Spacer(GlanceModifier.height(8.dp))
                Text("Open your dashboard to see today's priorities.")
                Spacer(GlanceModifier.height(10.dp))
                Text("TAP TO OPEN  →", modifier = GlanceModifier.clickable(actionStartActivity<MainActivity>()))
            }
        }
    }
}

class LargeDayFlowWidget : GlanceAppWidget() {
    override suspend fun provideGlance(context: Context, id: GlanceId) {
        provideContent {
            Column(
                modifier = GlanceModifier.fillMaxSize()
                    .background(ColorProvider(Color(0xFF171923), Color(0xFF171923)))
                    .padding(16.dp)
            ) {
                Text("DAYFLOW", style = TextStyle(fontSize = 12.sp))
                Spacer(GlanceModifier.height(6.dp))
                Text("Your priorities", style = TextStyle(fontSize = 20.sp))
                Spacer(GlanceModifier.height(12.dp))
                Row {
                    Column(modifier = GlanceModifier.defaultWeight().padding(6.dp)) {
                        Text("DO")
                        Text("Important + urgent")
                    }
                    Column(modifier = GlanceModifier.defaultWeight().padding(6.dp)) {
                        Text("DESIGN")
                        Text("Important")
                    }
                }
                Spacer(GlanceModifier.height(8.dp))
                Row {
                    Column(modifier = GlanceModifier.defaultWeight().padding(6.dp)) {
                        Text("DELEGATE")
                        Text("Urgent")
                    }
                    Column(modifier = GlanceModifier.defaultWeight().padding(6.dp)) {
                        Text("DELETE")
                        Text("Not a priority")
                    }
                }
                Spacer(GlanceModifier.height(12.dp))
                Text("OPEN FULL DAYFLOW  →", modifier = GlanceModifier.clickable(actionStartActivity<MainActivity>()))
            }
        }
    }
}

class CompactWidgetReceiver : GlanceAppWidgetReceiver() {
    override val glanceAppWidget: GlanceAppWidget = CompactDayFlowWidget()
}

class LargeWidgetReceiver : GlanceAppWidgetReceiver() {
    override val glanceAppWidget: GlanceAppWidget = LargeDayFlowWidget()
}
