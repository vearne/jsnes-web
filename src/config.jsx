import React from "react";

const config = {
    ROMS: {
        double_dragon1: {
            name: "double_dragon1",
            url: "https://ut-bucket01.sh1a.qingstor.com/myrom/double_dragon1.nes",
        },
        double_dragon2: {
            name: "double_dragon2",
            url: "https://ut-bucket01.sh1a.qingstor.com/myrom/double_dragon2.nes",
        },
        sky_destroyer: {
            name: "sky_destroyer",
            url: "https://ut-bucket01.sh1a.qingstor.com/myrom/sky_destroyer.nes",
        },
        squirrel: {
            name: "squirrel",
            url: "https://ut-bucket01.sh1a.qingstor.com/myrom/squirrel.nes",
        },
        super_mario: {
            name: "super_mario",
            url: "https://ut-bucket01.sh1a.qingstor.com/myrom/super_mario.nes",
        },
        tankedazhan: {
            name: "tankedazhan",
            url: "https://ut-bucket01.sh1a.qingstor.com/myrom/tankedazhan.nes",
        },
    },
    GOOGLE_ANALYTICS_CODE: import.meta.env.VITE_GOOGLE_ANALYTICS_CODE,
    SENTRY_URI: import.meta.env.VITE_SENTRY_URI,
};

export default config;
