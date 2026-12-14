plugins {
    id("com.android.application")
}

android {
    namespace = "com.ornek.stepviewer"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.ornek.stepviewer"
        minSdk = 24
        targetSdk = 34
        versionCode = 3
        versionName = "1.1.1"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    // wasm ve step dosyalari sikistirilmadan paketlensin (hizli okuma)
    androidResources {
        noCompress += listOf("wasm", "step")
    }
}
