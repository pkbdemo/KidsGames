"""
Generate warm, lively Taiwan Mandarin voiceovers for KidsGames v13.0 (Anime 3D Edition)
using Microsoft Edge Neural TTS (`zh-TW-HsiaoChenNeural`).
"""
import asyncio
import os
import edge_tts

OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), "audio", "voice")
os.makedirs(OUT_DIR, exist_ok=True)

VOICE = "zh-TW-HsiaoChenNeural"

LINES = {
    # Hub & Character Greetings
    "hub_welcome": ("歡迎來到晴空櫻丘小鎮！點點看你想玩哪一個遊戲喔！", "+8%"),
    "char_hana": ("哈囉！我是小花，一起去種美麗的花朵吧！", "+12%"),
    "char_mame": ("汪汪！豆柴最喜歡泡暖呼呼的溫泉泡泡浴囉！", "+14%"),
    "char_ume": ("你好呀！我是小梅，一起來做可愛的日式便當吧！", "+12%"),
    "char_mikan": ("喵喵！郵差咪醬準備出發送信囉！", "+14%"),

    # Game 1: Sakura Garden
    "intro_garden": ("歡迎來到櫻花花園！先點土堆種下種子，再幫忙澆澆水吧！", "+8%"),
    "garden_plant": ("種下魔法種子囉！快點幫它澆澆水！", "+12%"),
    "garden_water": ("嘩啦啦，小芽正在長大喔！", "+12%"),
    "garden_bloom": ("哇！花朵盛開了！蝴蝶也飛來跳舞囉！", "+14%"),
    "garden_all": ("太厲害了！整個花園都開滿了閃亮亮的花朵！", "+12%"),

    # Game 2: Shiba Onsen
    "intro_onsen": ("豆柴來泡溫泉囉！先幫豆柴抹上香香的泡泡吧！", "+10%"),
    "onsen_soap": ("哇哈哈，好多軟綿綿的泡泡，好癢喔！", "+14%"),
    "onsen_rinse": ("嘩啦啦，把泡泡沖乾淨囉！", "+12%"),
    "onsen_dry": ("呼呼呼，毛茸茸的好舒服！幫豆柴選一個可愛頭飾吧！", "+12%"),
    "onsen_dress": ("哇！豆柴變得超級可愛！閃亮亮喔！", "+14%"),

    # Game 3: Kawaii Bento
    "intro_bento": ("歡迎來到小梅的便當屋！點選美味食材，放進木頭便當盒裡吧！", "+8%"),
    "bento_add": ("看起來好好吃喔！", "+14%"),
    "bento_complete": ("哇！超可愛的愛心便當完成囉！開動吧！", "+14%"),
    "bento_free": ("自由創作模式！想放什麼美味點心都可以喔！", "+10%"),

    # Game 4: Cat Postman
    "intro_postman": ("咪醬要送信囉！點點看河上的小木橋，把道路連起來吧！", "+8%"),
    "postman_go": ("道路連通囉！咪醬出發去送信！", "+14%"),
    "postman_deliver": ("叮咚！信送到囉！謝謝你幫忙，太棒了！", "+14%"),

    # Praise & Bedtime
    "praise_great": ("好棒喔！你做得真好！", "+14%"),
    "bedtime": ("天黑囉，豆柴和小貓咪去睡覺了，明天再一起玩喔，晚安！", "-4%"),
}


async def gen_all():
    for key, (text, rate) in LINES.items():
        path = os.path.join(OUT_DIR, f"{key}.mp3")
        comm = edge_tts.Communicate(text, VOICE, rate=rate, pitch="+8Hz")
        await comm.save(path)
        print(f"Generated {key}.mp3 ({os.path.getsize(path)//1024}KB)")


if __name__ == "__main__":
    asyncio.run(gen_all())
