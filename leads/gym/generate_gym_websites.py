import json
import os
import re
from datetime import datetime
import random

MOTIVATION_QUOTES = [
    "No Pain, No Gain", "Beast Mode: ON", "Train Insane or Remain the Same",
    "Sweat Now, Shine Later", "Your Body Can Do It", "Stronger Every Day",
    "Push Your Limits", "Dream Big, Lift Heavy", "Champions Train Here",
    "Make Yourself Proud", "Earn Your Body", "Hustle For That Muscle",
    "Rise And Grind", "Your Only Limit Is You", "Be Stronger Than Your Excuses"
]

FITNESS_IMAGES = [
    "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=600&fit=crop",
    "https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=400&h=600&fit=crop",
    "https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?w=400&h=600&fit=crop",
    "https://images.unsplash.com/photo-1605296867424-35fc25c9212a?w=400&h=600&fit=crop",
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=600&fit=crop",
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=600&fit=crop",
    "https://images.unsplash.com/photo-1550345332-09e3ac987658?w=400&h=600&fit=crop",
    "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=600&fit=crop",
    "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&h=600&fit=crop",
    "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=400&h=600&fit=crop",
    "https://images.unsplash.com/photo-1583454155184-870a1f63aebc?w=400&h=600&fit=crop",
    "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=400&h=600&fit=crop",
    "https://images.unsplash.com/photo-1532384748853-8f54a8f476e2?w=400&h=600&fit=crop",
    "https://images.unsplash.com/photo-1584466977773-e625c37cdd50?w=400&h=600&fit=crop",
    "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=600&fit=crop",
    "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&h=600&fit=crop",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=600&fit=crop",
    "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=400&h=600&fit=crop",
]

def slugify(text):
    text = text.lower().strip()
    text = re.sub(r'[^\w\s-]', '', text)
    text = re.sub(r'[-\s]+', '-', text)
    return text

def get_random_quotes(count=6):
    return random.sample(MOTIVATION_QUOTES, min(count, len(MOTIVATION_QUOTES)))

def get_random_images(count=18):
    return random.choices(FITNESS_IMAGES, k=count)

def generate_website_html(gym_data, index):
    original = gym_data.get('original_data', {})
    content = gym_data.get('website_content', {})
    gym_info = content.get('gym_info', {})
    hero = content.get('hero_section', {})
    about = content.get('about_section', {})
    services = content.get('services_section', {})
    pricing = content.get('pricing_section', {})
    seo = content.get('seo_data', {})

    quotes = get_random_quotes(6)
    images = get_random_images(18)

    name = gym_info.get('name', original.get('name', 'Gym'))
    locality = gym_info.get('locality', original.get('locality', ''))
    city = gym_info.get('city', original.get('city', 'Delhi'))
    address = gym_info.get('address', original.get('address', ''))
    phone = gym_info.get('phone', original.get('phone', ''))
    timing = gym_info.get('timing', original.get('timing', '6 AM - 10 PM'))
    rating = original.get('rating', '4.5')
    reviews = original.get('review_count', '100')
    tagline = hero.get('tagline', 'Transform Your Body, Transform Your Life')
    mission = about.get('mission', 'We are dedicated to helping you achieve your fitness goals with state-of-the-art equipment and expert trainers.')
    services_list = services.get('services', [])
    plans = pricing.get('plans', [])
    meta_title = seo.get('meta_title', name + ' - Best Gym in ' + locality + ', ' + city)
    meta_desc = seo.get('meta_description', 'Join ' + name + ' for world-class fitness training in ' + locality + '.')

    # Hero text lines from gym name
    name_words = name.split()
    hero_lines = []
    if len(name_words) <= 2:
        hero_lines = [name, 'Fitness', 'Center', locality if locality else city, 'Join Now']
    else:
        hero_lines = name_words[:5] if len(name_words) >= 5 else name_words + ['Fitness', 'Center'][:5-len(name_words)]

    # About text
    about_lines = ['Transform', 'Your Body', 'With Us', 'Expert Training', '24/7 Access']

    # Services for yellow section
    svc_names = [s.get('name', 'Service') for s in services_list[:4]] if services_list else ['Weight Training', 'Cardio Zone', 'Personal Training', 'Group Classes']

    # Pricing for blue section
    plan_names = [p.get('name', 'Plan') for p in plans[:3]] if plans else ['Basic', 'Premium', 'Elite']

    # Build phone slideshow images HTML
    def build_phone_images(img_list, titles):
        html = ''
        for i, img in enumerate(img_list):
            active = ' class="active"' if i == 0 else ''
            html += '<img src="' + img + '" alt="Fitness"' + active + '>'
        return html

    phone_set_1 = build_phone_images(images[0:3], ['Train Hard', 'Stay Strong', 'Beast Mode'])
    phone_set_2 = build_phone_images(images[3:6], ['Power Lift', 'Cardio King', 'Flex Zone'])
    phone_set_3 = build_phone_images(images[6:9], ['Iron Will', 'Grind Mode', 'Champion'])
    phone_set_4 = build_phone_images(images[9:12], ['Train Hard', 'Stay Strong', 'Beast Mode'])
    phone_set_5 = build_phone_images(images[12:15], ['Power Lift', 'Cardio King', 'Flex Zone'])
    phone_set_6 = build_phone_images(images[15:18], ['Iron Will', 'Grind Mode', 'Champion'])

    html = '''<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>''' + meta_title + '''</title>
    <meta name="description" content="''' + meta_desc + '''">
    <meta name="keywords" content="gym, fitness, ''' + locality + ''', ''' + city + ''', workout, training, ''' + name + '''">
    <meta name="geo.region" content="IN-DL">
    <meta name="geo.placename" content="''' + locality + '''">
    <link href="https://fonts.googleapis.com/css2?family=Anton&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        :root {
            --red: #FF4500;
            --black: #0a0a0a;
            --yellow: #FFD700;
            --blue: #1E90FF;
            --green: #00C853;
            --orange: #FF6B00;
            --purple: #7C3AED;
            --white: #ffffff;
            --curve-size: 80px;
        }
        html { scroll-behavior: smooth; }
        body { font-family: 'Space Grotesk', sans-serif; background: var(--black); color: var(--white); overflow-x: hidden; cursor: none; }

        .cursor { width: 20px; height: 20px; border: 2px solid var(--red); border-radius: 50%; position: fixed; pointer-events: none; z-index: 9999; transition: transform 0.15s ease, background 0.15s ease; mix-blend-mode: difference; }
        .cursor-dot { width: 6px; height: 6px; background: var(--red); border-radius: 50%; position: fixed; pointer-events: none; z-index: 9999; transition: transform 0.05s ease; }
        .cursor.hover { transform: scale(2.5); background: rgba(255, 0, 0, 0.1); border-color: var(--yellow); }

        ::-webkit-scrollbar { width: 10px; }
        ::-webkit-scrollbar-track { background: var(--black); }
        ::-webkit-scrollbar-thumb { background: linear-gradient(180deg, var(--red), var(--yellow)); border-radius: 10px; border: 2px solid var(--black); }

        nav { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; display: flex; justify-content: space-between; align-items: center; padding: 25px 50px; mix-blend-mode: difference; transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
        nav.scrolled { padding: 15px 50px; backdrop-filter: blur(20px); background: rgba(10, 10, 10, 0.3); }
        nav .logo { font-size: 14px; letter-spacing: 3px; text-transform: lowercase; color: var(--white); }
        nav .contact-btn { font-size: 14px; letter-spacing: 3px; text-transform: lowercase; color: var(--white); text-decoration: none; cursor: pointer; padding: 12px 28px; border: 1px solid transparent; border-radius: 50px; transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); position: relative; overflow: hidden; }
        nav .contact-btn::before { content: ''; position: absolute; inset: 0; background: var(--red); transform: scaleX(0); transform-origin: right; transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1); z-index: -1; border-radius: 50px; }
        nav .contact-btn:hover { border-color: var(--red); }
        nav .contact-btn:hover::before { transform: scaleX(1); transform-origin: left; }

        .scroll-progress { position: fixed; top: 0; left: 0; height: 4px; background: linear-gradient(90deg, var(--red), var(--yellow), var(--red)); background-size: 200% 100%; animation: gradientFlow 2s linear infinite; z-index: 1001; width: 0%; border-radius: 0 10px 10px 0; box-shadow: 0 0 20px var(--red); }
        @keyframes gradientFlow { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }

        section { min-height: 100vh; position: relative; overflow: hidden; }

        .curve-top { position: absolute; top: -1px; left: 0; width: 100%; height: var(--curve-size); overflow: hidden; z-index: 5; }
        .curve-top svg { position: absolute; bottom: 0; width: 100%; height: 100%; }
        .curve-bottom { position: absolute; bottom: -1px; left: 0; width: 100%; height: var(--curve-size); overflow: hidden; z-index: 5; }
        .curve-bottom svg { position: absolute; top: 0; width: 100%; height: 100%; }

        .particles { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 1; }
        .particle { position: absolute; width: 4px; height: 4px; background: var(--red); border-radius: 50%; opacity: 0.3; animation: float 8s infinite ease-in-out; }
        @keyframes float { 0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.3; } 50% { transform: translateY(-100px) rotate(180deg); opacity: 0.8; } }

        .magnetic { transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1); }

        .animated-text { position: relative; width: 100%; text-align: center; }
        .animated-text .text-line { font-family: 'Anton', sans-serif; font-size: clamp(50px, 12vw, 160px); line-height: 1.05; text-transform: uppercase; letter-spacing: -3px; position: relative; display: block; overflow: hidden; }
        .animated-text .word { display: inline-block; margin: 0 0.1em; opacity: 0; transform: translateY(80px) rotateX(-90deg); transform-origin: center bottom; transition: all 0.6s cubic-bezier(0.23, 1, 0.32, 1); }
        .animated-text .text-line.visible .word { opacity: 1; transform: translateY(0) rotateX(0deg); }
        .animated-text .word:nth-child(1) { transition-delay: 0s; }
        .animated-text .word:nth-child(2) { transition-delay: 0.08s; }
        .animated-text .word:nth-child(3) { transition-delay: 0.16s; }
        .animated-text .word:nth-child(4) { transition-delay: 0.24s; }
        .animated-text .word:nth-child(5) { transition-delay: 0.32s; }
        .animated-text .word { cursor: default; transition: all 0.3s ease; position: relative; }
        .animated-text .word:hover { color: var(--orange); transform: translateY(-5px); }
        .animated-text .word::after { content: ''; position: absolute; bottom: -5px; left: 50%; transform: translateX(-50%) scaleX(0); width: 100%; height: 6px; background: linear-gradient(to bottom, #aaa, #777, #555, #777, #999); border-radius: 4px; transition: all 0.3s ease; opacity: 0; z-index: 1; }
        .animated-text .word:hover::after { transform: translateX(-50%) scaleX(1); opacity: 1; box-shadow: calc(100% + 5px) 3px 0 8px #111, calc(100% + 5px) 3px 0 11px #333; }
        .animated-text .word::before { content: ''; position: absolute; bottom: -12px; left: -8px; width: 22px; height: 22px; background: radial-gradient(circle at 30% 30%, #555, #222 40%, #111 70%, #000); border-radius: 50%; border: 3px solid #333; box-shadow: inset 3px 3px 6px rgba(255,255,255,0.15), inset -2px -2px 6px rgba(0,0,0,0.8), 3px 3px 8px rgba(0,0,0,0.6); transition: all 0.3s ease; transform: scale(0); opacity: 0; z-index: 2; }
        .animated-text .word:hover::before { transform: scale(1); opacity: 1; }
        .animated-text .text-line.visible .word { animation: wordBounce 3s ease-in-out infinite; }
        .animated-text .text-line.visible .word:nth-child(1) { animation-delay: 0s; }
        .animated-text .text-line.visible .word:nth-child(2) { animation-delay: 0.2s; }
        .animated-text .text-line.visible .word:nth-child(3) { animation-delay: 0.4s; }
        .animated-text .text-line.visible .word:nth-child(4) { animation-delay: 0.6s; }
        .animated-text .text-line.visible .word:nth-child(5) { animation-delay: 0.8s; }
        @keyframes wordBounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }

        .animated-text .letter { display: inline-block; transition: all 0.3s ease; }
        @keyframes letterFlip { 0% { transform: rotateY(0deg); } 100% { transform: rotateY(360deg); } }
        @keyframes letterBounce { 0%, 100% { transform: translateY(0); } 25% { transform: translateY(-15px); } 50% { transform: translateY(-5px); } 75% { transform: translateY(-10px); } }
        @keyframes letterSpin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes letterPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.5); } }
        .animated-text .letter.flip:hover { animation: letterFlip 0.6s ease-in-out forwards; color: var(--orange); }
        .animated-text .letter.bounce:hover { animation: letterBounce 0.5s ease-in-out forwards; color: var(--yellow); }
        .animated-text .letter.spin:hover { animation: letterSpin 0.5s ease-in-out forwards; color: var(--red); }
        .animated-text .letter.pulse:hover { animation: letterPulse 0.4s ease-in-out forwards; color: var(--orange); }
        .animated-text .letter:hover { color: var(--orange); transform: scale(1.3) translateY(-5px); cursor: pointer; }

        .hero .text-line { color: var(--black); }
        .hero .word:hover { color: #333; }
        .about .text-line, .contact .text-line { color: var(--red); }
        .about .word:hover, .contact .word:hover { color: var(--orange); }

        .hero { background: var(--red); display: flex; flex-direction: column; justify-content: center; padding: 120px 40px 100px; position: relative; }
        .hero::before { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at 20% 80%, rgba(0,0,0,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%); pointer-events: none; }
        .hero .text-line { color: var(--black); }

        .scroll-indicator { position: absolute; bottom: 60px; left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 15px; color: var(--black); }
        .scroll-indicator span { font-size: 11px; letter-spacing: 4px; text-transform: uppercase; opacity: 0.8; }
        .scroll-mouse { width: 26px; height: 42px; border: 2px solid var(--black); border-radius: 20px; position: relative; opacity: 0.8; }
        .scroll-mouse::before { content: ''; position: absolute; top: 8px; left: 50%; transform: translateX(-50%); width: 4px; height: 6px; background: var(--black); border-radius: 4px; animation: scrollWheel 2s infinite; }
        @keyframes scrollWheel { 0% { transform: translateX(-50%) translateY(0); opacity: 1; } 100% { transform: translateX(-50%) translateY(15px); opacity: 0; } }

        .about { background: var(--black); display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 140px 40px; text-align: center; position: relative; }
        .about::before { content: ''; position: absolute; width: 600px; height: 600px; background: radial-gradient(circle, rgba(255,0,0,0.05) 0%, transparent 70%); top: 50%; left: 50%; transform: translate(-50%, -50%); pointer-events: none; }
        .about .text-line { color: var(--red); }

        .experience-card { position: absolute; right: 8%; top: 50%; transform: translateY(-50%) rotate(5deg) translateX(100px); background: linear-gradient(135deg, #c9a227 0%, #e8d48b 50%, #c9a227 100%); padding: 35px; width: 300px; color: var(--black); opacity: 0; transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); z-index: 100; border-radius: 24px; box-shadow: 0 30px 60px rgba(201, 162, 39, 0.3); overflow: hidden; }
        .experience-card::before { content: ''; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%); animation: cardShine 3s infinite; }
        @keyframes cardShine { 0% { transform: translateX(-100%) rotate(45deg); } 100% { transform: translateX(100%) rotate(45deg); } }
        .experience-card.visible { opacity: 1; transform: translateY(-50%) rotate(5deg) translateX(0); }
        .experience-card:hover { transform: translateY(-50%) rotate(0deg) scale(1.05); }
        .experience-card h3 { font-size: 13px; font-weight: 700; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 3px; position: relative; }
        .experience-card p { font-size: 14px; line-height: 1.7; margin-bottom: 18px; position: relative; }
        .experience-card .rating { font-size: 24px; font-weight: 700; color: var(--black); }
        .experience-card .rating-stars { color: #FFD700; font-size: 18px; }

        .project { min-height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 140px 40px; position: relative; overflow: hidden; }
        .project-title { position: absolute; top: 50px; left: 50px; font-size: 13px; letter-spacing: 4px; text-transform: uppercase; opacity: 0; transform: translateY(-20px); z-index: 10; transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1); padding: 12px 24px; border: 1px solid currentColor; border-radius: 50px; }
        .project.in-view .project-title { opacity: 0.9; transform: translateY(0); }

        .bg-animated-text { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; align-items: center; pointer-events: none; z-index: 1; }
        .bg-animated-text .text-line { font-family: 'Anton', sans-serif; font-size: clamp(50px, 12vw, 140px); line-height: 1; text-transform: uppercase; letter-spacing: -3px; opacity: 0; transform: translateY(30px); transition: opacity 1s ease, transform 1s ease; }
        .bg-animated-text .text-line.visible { opacity: 0.1; transform: translateY(0); }

        .project-oi { background: var(--yellow); color: var(--black); }
        .project-oi .text-line { color: var(--black); }
        .project-itau { background: var(--blue); color: var(--white); }
        .project-itau .text-line { color: var(--white); }
        .project-globo { background: var(--green); color: var(--white); }
        .project-globo .text-line { color: var(--white); }

        .orbit-container { position: relative; width: 700px; height: 550px; z-index: 10; margin: 0 auto; }
        .orbit-track { position: absolute; inset: 20px; border: 2px dashed rgba(255,255,255,0.15); border-radius: 50%; }
        .orbit-phone { position: absolute; width: 140px; height: 300px; background: var(--white); border-radius: 28px; padding: 6px; box-shadow: 0 25px 60px rgba(0,0,0,0.4); cursor: pointer; transition: box-shadow 0.3s ease; }
        .orbit-phone:hover { box-shadow: 0 35px 80px rgba(0,0,0,0.5); }
        .orbit-phone .phone-screen { width: 100%; height: 100%; border-radius: 22px; overflow: hidden; }

        .phone-slideshow { position: relative; width: 100%; height: 100%; overflow: hidden; border-radius: 22px; }
        .phone-slideshow img { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.8s ease-in-out; }
        .phone-slideshow img.active { opacity: 1; }
        .phone-overlay { position: absolute; bottom: 0; left: 0; right: 0; padding: 15px 10px; background: linear-gradient(transparent, rgba(0,0,0,0.8)); z-index: 2; }
        .phone-overlay-title { font-size: 10px; font-weight: 700; color: #fff; text-transform: uppercase; letter-spacing: 1px; }
        .phone-overlay-subtitle { font-size: 8px; color: rgba(255,255,255,0.7); margin-top: 3px; }

        .contact { background: var(--black); display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 140px 40px; text-align: center; position: relative; }
        .contact::before { content: ''; position: absolute; width: 800px; height: 800px; background: radial-gradient(circle, rgba(255,0,0,0.03) 0%, transparent 70%); top: 50%; left: 50%; transform: translate(-50%, -50%); pointer-events: none; animation: pulse 4s ease-in-out infinite; }
        @keyframes pulse { 0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 1; } 50% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.7; } }
        .contact .text-line { color: var(--red); }

        .contact-info { margin: 30px 0; font-size: 16px; line-height: 2; opacity: 0.8; }
        .contact-info a { color: var(--red); text-decoration: none; }
        .contact-info a:hover { text-decoration: underline; }

        .contact-btn-large { width: 140px; height: 140px; background: linear-gradient(135deg, var(--white) 0%, #f0f0f0 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-top: 30px; cursor: pointer; transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); opacity: 0; transform: scale(0.5) rotate(-180deg); z-index: 10; position: relative; overflow: hidden; text-decoration: none; }
        .contact-btn-large::before { content: ''; position: absolute; inset: -3px; background: linear-gradient(135deg, var(--red), var(--yellow), var(--red)); border-radius: 50%; z-index: -1; animation: rotateBorder 3s linear infinite; }
        .contact-btn-large::after { content: ''; position: absolute; inset: 3px; background: linear-gradient(135deg, var(--white) 0%, #f0f0f0 100%); border-radius: 50%; z-index: -1; }
        @keyframes rotateBorder { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .contact-btn-large.visible { opacity: 1; transform: scale(1) rotate(0deg); }
        .contact-btn-large:hover { transform: scale(1.15); box-shadow: 0 30px 80px rgba(255,0,0,0.3); }
        .contact-btn-large svg { width: 45px; height: 45px; color: var(--black); transform: rotate(-45deg); transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1); position: relative; z-index: 1; }
        .contact-btn-large:hover svg { transform: rotate(0deg); }

        .side-nav { position: fixed; right: 30px; top: 50%; transform: translateY(-50%); z-index: 1000; display: flex; flex-direction: column; gap: 18px; padding: 20px 10px; background: rgba(255,255,255,0.03); border-radius: 30px; backdrop-filter: blur(10px); }
        .side-nav-dot { width: 12px; height: 12px; border-radius: 50%; background: rgba(255,255,255,0.2); cursor: pointer; transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); position: relative; }
        .side-nav-dot::before { content: ''; position: absolute; inset: -4px; border: 1px solid transparent; border-radius: 50%; transition: all 0.3s ease; }
        .side-nav-dot:hover { background: rgba(255,255,255,0.5); transform: scale(1.2); }
        .side-nav-dot.active { background: var(--red); transform: scale(1.4); box-shadow: 0 0 20px rgba(255,0,0,0.5); }
        .side-nav-dot.active::before { border-color: rgba(255,0,0,0.3); }

        .motivation-quote { position: absolute; background: rgba(0,0,0,0.8); color: #fff; padding: 15px 25px; border-radius: 15px; font-size: 14px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; z-index: 15; opacity: 0; transform: translateY(20px); transition: all 0.6s ease; border-left: 4px solid var(--red); max-width: 200px; box-shadow: 0 10px 30px rgba(0,0,0,0.3); }
        .motivation-quote.visible { opacity: 1; transform: translateY(0); }
        .motivation-quote.light { background: rgba(255,255,255,0.95); color: #000; }
        .motivation-quote::before { content: '"'; font-size: 30px; color: var(--red); position: absolute; top: 5px; left: 10px; opacity: 0.5; }
        .quote-hero-1 { bottom: 25%; right: 5%; }
        .quote-about-1 { bottom: 20%; right: 15%; }
        .quote-yellow-1 { top: 15%; right: 15%; }
        .quote-blue-1 { bottom: 15%; left: 15%; }
        .quote-contact-1 { top: 25%; left: 8%; }

        .loading-screen { position: fixed; inset: 0; background: var(--black); z-index: 10000; display: flex; align-items: center; justify-content: center; transition: opacity 0.6s ease, visibility 0.6s ease; }
        .loading-screen.hidden { opacity: 0; visibility: hidden; }
        .loader { width: 60px; height: 60px; border: 3px solid transparent; border-top-color: var(--red); border-radius: 50%; animation: spin 1s linear infinite; position: relative; }
        .loader::before { content: ''; position: absolute; inset: 5px; border: 3px solid transparent; border-top-color: var(--yellow); border-radius: 50%; animation: spin 0.8s linear infinite reverse; }
        @keyframes spin { to { transform: rotate(360deg); } }

        @media (min-width: 769px) { html { scroll-snap-type: y proximity; } section { scroll-snap-align: start; } }

        @media (max-width: 768px) {
            body { cursor: auto; }
            .cursor, .cursor-dot { display: none; }
            nav { padding: 15px 20px; }
            nav .contact-btn { padding: 8px 16px; font-size: 12px; }
            .hero, .about, .project, .contact { padding: 100px 20px; }
            .animated-text .text-line { font-size: clamp(36px, 10vw, 80px); letter-spacing: -2px; }
            .experience-card { display: none; }
            .orbit-container { width: 380px; height: 380px; }
            .orbit-phone { width: 80px; height: 170px; border-radius: 16px; padding: 4px; }
            .orbit-phone .phone-screen { border-radius: 12px; }
            .orbit-track { inset: 30px; }
            .side-nav { display: none; }
            .bg-animated-text .text-line { font-size: clamp(30px, 8vw, 60px); }
            .project-title { position: static; margin-bottom: 30px; text-align: center; transform: none; opacity: 1; }
            .curve-top, .curve-bottom { height: 50px; }
            .contact-btn-large { width: 100px; height: 100px; }
            .contact-btn-large svg { width: 30px; height: 30px; }
            .motivation-quote { display: none; }
        }
    </style>
</head>
<body>
    <div class="loading-screen" id="loadingScreen"><div class="loader"></div></div>
    <div class="cursor" id="cursor"></div>
    <div class="cursor-dot" id="cursorDot"></div>
    <div class="scroll-progress" id="scrollProgress"></div>

    <nav id="mainNav">
        <div class="logo magnetic">''' + name + '''</div>
        <a href="#section-5" class="contact-btn magnetic">contact us</a>
    </nav>

    <div class="side-nav" id="sideNav">
        <div class="side-nav-dot active" data-index="0"></div>
        <div class="side-nav-dot" data-index="1"></div>
        <div class="side-nav-dot" data-index="2"></div>
        <div class="side-nav-dot" data-index="3"></div>
        <div class="side-nav-dot" data-index="4"></div>
        <div class="side-nav-dot" data-index="5"></div>
    </div>

    <section class="hero" id="section-0">
        <div class="particles" id="heroParticles"></div>
        <div class="animated-text" id="heroText"></div>
        <div class="scroll-indicator">
            <span>Discover More</span>
            <div class="scroll-mouse"></div>
        </div>
        <div class="motivation-quote quote-hero-1" id="quoteHero">''' + quotes[0] + '''</div>
        <div class="curve-bottom">
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
                <path fill="var(--black)" d="M0,80 C360,0 1080,0 1440,80 L1440,80 L0,80 Z"></path>
            </svg>
        </div>
    </section>

    <section class="about" id="section-1">
        <div class="particles" id="aboutParticles"></div>
        <div class="animated-text" id="aboutText"></div>
        <div class="experience-card magnetic" id="expCard">
            <h3>Why Choose Us</h3>
            <p>''' + mission + '''</p>
            <div class="rating">''' + str(rating) + ''' <span class="rating-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span></div>
            <p style="font-size:12px;margin-top:10px;">Based on ''' + str(reviews) + ''' reviews</p>
        </div>
        <div class="motivation-quote quote-about-1" id="quoteAbout">''' + quotes[1] + '''</div>
        <div class="curve-bottom">
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
                <path fill="var(--yellow)" d="M0,80 C480,20 960,20 1440,80 L1440,80 L0,80 Z"></path>
            </svg>
        </div>
    </section>

    <section class="project project-oi" id="section-2">
        <div class="curve-top">
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
                <path fill="var(--black)" d="M0,0 C480,80 960,80 1440,0 L1440,0 L0,0 Z"></path>
            </svg>
        </div>
        <div class="project-title">Our Services</div>
        <div class="bg-animated-text" id="oiText"></div>
        <div class="orbit-container" id="oiOrbit">
            <div class="orbit-track"></div>
            <div class="orbit-phone" data-index="0">
                <div class="phone-screen">
                    <div class="phone-slideshow">''' + phone_set_1 + '''<div class="phone-overlay"><div class="phone-overlay-title">Train Hard</div><div class="phone-overlay-subtitle">''' + (svc_names[0] if svc_names else 'Fitness') + '''</div></div></div>
                </div>
            </div>
            <div class="orbit-phone" data-index="1">
                <div class="phone-screen">
                    <div class="phone-slideshow">''' + phone_set_2 + '''<div class="phone-overlay"><div class="phone-overlay-title">Stay Strong</div><div class="phone-overlay-subtitle">''' + (svc_names[1] if len(svc_names) > 1 else 'Cardio') + '''</div></div></div>
                </div>
            </div>
            <div class="orbit-phone" data-index="2">
                <div class="phone-screen">
                    <div class="phone-slideshow">''' + phone_set_3 + '''<div class="phone-overlay"><div class="phone-overlay-title">Beast Mode</div><div class="phone-overlay-subtitle">''' + (svc_names[2] if len(svc_names) > 2 else 'Training') + '''</div></div></div>
                </div>
            </div>
        </div>
        <div class="motivation-quote light quote-yellow-1" id="quoteYellow">''' + quotes[2] + '''</div>
        <div class="curve-bottom">
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
                <path fill="var(--blue)" d="M0,80 C360,0 1080,0 1440,80 L1440,80 L0,80 Z"></path>
            </svg>
        </div>
    </section>

    <section class="project project-itau" id="section-3">
        <div class="curve-top">
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
                <path fill="var(--yellow)" d="M0,0 C360,80 1080,80 1440,0 L1440,0 L0,0 Z"></path>
            </svg>
        </div>
        <div class="project-title">Membership Plans</div>
        <div class="bg-animated-text" id="itauText"></div>
        <div class="orbit-container" id="itauOrbit">
            <div class="orbit-track"></div>
            <div class="orbit-phone" data-index="0">
                <div class="phone-screen">
                    <div class="phone-slideshow">''' + phone_set_4 + '''<div class="phone-overlay"><div class="phone-overlay-title">''' + plan_names[0] + '''</div><div class="phone-overlay-subtitle">Membership</div></div></div>
                </div>
            </div>
            <div class="orbit-phone" data-index="1">
                <div class="phone-screen">
                    <div class="phone-slideshow">''' + phone_set_5 + '''<div class="phone-overlay"><div class="phone-overlay-title">''' + (plan_names[1] if len(plan_names) > 1 else 'Premium') + '''</div><div class="phone-overlay-subtitle">Membership</div></div></div>
                </div>
            </div>
            <div class="orbit-phone" data-index="2">
                <div class="phone-screen">
                    <div class="phone-slideshow">''' + phone_set_6 + '''<div class="phone-overlay"><div class="phone-overlay-title">''' + (plan_names[2] if len(plan_names) > 2 else 'Elite') + '''</div><div class="phone-overlay-subtitle">Membership</div></div></div>
                </div>
            </div>
        </div>
        <div class="motivation-quote quote-blue-1" id="quoteBlue">''' + quotes[3] + '''</div>
        <div class="curve-bottom">
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
                <path fill="var(--green)" d="M0,80 C480,0 960,0 1440,80 L1440,80 L0,80 Z"></path>
            </svg>
        </div>
    </section>

    <section class="project project-globo" id="section-4">
        <div class="curve-top">
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
                <path fill="var(--blue)" d="M0,0 C480,80 960,80 1440,0 L1440,0 L0,0 Z"></path>
            </svg>
        </div>
        <div class="project-title">Facilities & Equipment</div>
        <div class="bg-animated-text" id="globoText"></div>
        <div class="orbit-container" id="globoOrbit">
            <div class="orbit-track"></div>
            <div class="orbit-phone" data-index="0">
                <div class="phone-screen">
                    <div class="phone-slideshow">''' + phone_set_1 + '''<div class="phone-overlay"><div class="phone-overlay-title">Modern Gym</div><div class="phone-overlay-subtitle">Equipment</div></div></div>
                </div>
            </div>
            <div class="orbit-phone" data-index="1">
                <div class="phone-screen">
                    <div class="phone-slideshow">''' + phone_set_2 + '''<div class="phone-overlay"><div class="phone-overlay-title">Cardio Zone</div><div class="phone-overlay-subtitle">Latest Machines</div></div></div>
                </div>
            </div>
            <div class="orbit-phone" data-index="2">
                <div class="phone-screen">
                    <div class="phone-slideshow">''' + phone_set_3 + '''<div class="phone-overlay"><div class="phone-overlay-title">Free Weights</div><div class="phone-overlay-subtitle">Full Range</div></div></div>
                </div>
            </div>
        </div>
        <div class="curve-bottom">
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
                <path fill="var(--black)" d="M0,80 C360,0 1080,0 1440,80 L1440,80 L0,80 Z"></path>
            </svg>
        </div>
    </section>

    <section class="contact" id="section-5">
        <div class="curve-top">
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
                <path fill="var(--green)" d="M0,0 C480,80 960,80 1440,0 L1440,0 L0,0 Z"></path>
            </svg>
        </div>
        <div class="particles" id="contactParticles"></div>
        <div class="animated-text" id="contactText"></div>
        <div class="contact-info">
            <p><strong>''' + address + '''</strong></p>
            <p>Phone: <a href="tel:''' + phone + '''">''' + phone + '''</a></p>
            <p>Hours: ''' + timing + '''</p>
            <p>''' + locality + ''', ''' + city + '''</p>
        </div>
        <div class="motivation-quote quote-contact-1" id="quoteContact">''' + quotes[4] + '''</div>
        <a href="tel:''' + phone + '''" class="contact-btn-large magnetic" id="contactBtn">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
            </svg>
        </a>
    </section>

    <script type="application/ld+json">
    {"@context":"https://schema.org","@type":"GymOrHealthClub","name":"''' + name + '''","address":{"@type":"PostalAddress","streetAddress":"''' + address + '''","addressLocality":"''' + locality + '''","addressRegion":"Delhi","addressCountry":"IN"},"telephone":"''' + phone + '''","aggregateRating":{"@type":"AggregateRating","ratingValue":"''' + str(rating) + '''","reviewCount":"''' + str(reviews) + '''"}}
    </script>

    <script>
        const cursor = document.getElementById('cursor');
        const cursorDot = document.getElementById('cursorDot');
        let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0;
        document.addEventListener('mousemove', (e) => { mouseX = e.clientX; mouseY = e.clientY; });
        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.15;
            cursorY += (mouseY - cursorY) * 0.15;
            cursor.style.left = cursorX - 10 + 'px';
            cursor.style.top = cursorY - 10 + 'px';
            cursorDot.style.left = mouseX - 3 + 'px';
            cursorDot.style.top = mouseY - 3 + 'px';
            requestAnimationFrame(animateCursor);
        }
        animateCursor();
        document.querySelectorAll('a, button, .side-nav-dot, .magnetic').forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        });

        document.querySelectorAll('.magnetic').forEach(elem => {
            elem.addEventListener('mousemove', (e) => {
                const rect = elem.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                elem.style.transform = 'translate(' + (x * 0.15) + 'px, ' + (y * 0.15) + 'px)';
            });
            elem.addEventListener('mouseleave', () => { elem.style.transform = 'translate(0, 0)'; });
        });

        function createParticles(containerId, count) {
            const container = document.getElementById(containerId);
            if (!container) return;
            for (let i = 0; i < count; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.cssText = 'left:' + (Math.random() * 100) + '%;top:' + (Math.random() * 100) + '%;width:' + (2 + Math.random() * 4) + 'px;height:' + (2 + Math.random() * 4) + 'px;animation-delay:' + (Math.random() * 8) + 's;animation-duration:' + (5 + Math.random() * 10) + 's;';
                container.appendChild(particle);
            }
        }
        createParticles('heroParticles', 15);
        createParticles('aboutParticles', 10);
        createParticles('contactParticles', 12);

        const textConfigs = {
            heroText: ''' + str(hero_lines) + ''',
            aboutText: ''' + str(about_lines) + ''',
            oiText: ''' + str(svc_names[:4]) + ''',
            itauText: ['Flexible', 'Membership', 'Plans For', 'Everyone'],
            globoText: ['World Class', 'Equipment', 'Modern', 'Facilities'],
            contactText: ['Visit Us', 'Today', 'Start Your', 'Journey']
        };

        const letterAnimations = {'P':'flip','W':'bounce','G':'spin','O':'pulse','M':'wave','Y':'glow','R':'flip','B':'shake','F':'bounce','L':'bounce','T':'flip','H':'wave'};

        function createAnimatedText(containerId, lines) {
            const container = document.getElementById(containerId);
            if (!container) return;
            container.innerHTML = '';
            lines.forEach((lineText) => {
                const line = document.createElement('div');
                line.className = 'text-line';
                const words = lineText.split(' ');
                words.forEach((wordText, wordIndex) => {
                    const word = document.createElement('span');
                    word.className = 'word';
                    const letters = wordText.split('');
                    letters.forEach((letterChar, letterIndex) => {
                        const letter = document.createElement('span');
                        letter.className = 'letter';
                        letter.textContent = letterChar;
                        const upperLetter = letterChar.toUpperCase();
                        if (letterIndex === 0 && letterAnimations[upperLetter]) letter.classList.add(letterAnimations[upperLetter]);
                        if ('AEIOU'.includes(upperLetter) && letterIndex !== 0) letter.classList.add('glow');
                        word.appendChild(letter);
                    });
                    line.appendChild(word);
                    if (wordIndex < words.length - 1) { const space = document.createElement('span'); space.innerHTML = '&nbsp;'; line.appendChild(space); }
                });
                container.appendChild(line);
            });
        }
        Object.keys(textConfigs).forEach(id => createAnimatedText(id, textConfigs[id]));

        const scrollProgress = document.getElementById('scrollProgress');
        const mainNav = document.getElementById('mainNav');
        window.addEventListener('scroll', () => {
            const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            scrollProgress.style.width = scrolled + '%';
            if (window.scrollY > 100) mainNav.classList.add('scrolled');
            else mainNav.classList.remove('scrolled');
        }, { passive: true });

        function revealTextLines(containerId) {
            const container = document.getElementById(containerId);
            if (!container) return;
            const lines = container.querySelectorAll('.text-line');
            lines.forEach((line, index) => { setTimeout(() => line.classList.add('visible'), index * 150); });
        }
        function revealBgTextLines(containerId) {
            const container = document.getElementById(containerId);
            if (!container) return;
            const lines = container.querySelectorAll('.text-line');
            lines.forEach((line, index) => { setTimeout(() => line.classList.add('visible'), index * 200); });
        }
        setTimeout(() => revealTextLines('heroText'), 500);

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const section = entry.target;
                    const sectionIndex = parseInt(section.id.split('-')[1]);
                    document.querySelectorAll('.side-nav-dot').forEach((dot, i) => dot.classList.toggle('active', i === sectionIndex));
                    section.classList.add('in-view');
                    const textContainers = ['heroText', 'aboutText', null, null, null, 'contactText'];
                    const bgTextContainers = [null, null, 'oiText', 'itauText', 'globoText', null];
                    if (textContainers[sectionIndex]) revealTextLines(textContainers[sectionIndex]);
                    if (bgTextContainers[sectionIndex]) revealBgTextLines(bgTextContainers[sectionIndex]);
                    if (sectionIndex === 0) setTimeout(() => document.getElementById('quoteHero')?.classList.add('visible'), 900);
                    if (sectionIndex === 1) { document.getElementById('expCard').classList.add('visible'); setTimeout(() => document.getElementById('quoteAbout')?.classList.add('visible'), 600); }
                    if (sectionIndex === 2) setTimeout(() => document.getElementById('quoteYellow')?.classList.add('visible'), 700);
                    if (sectionIndex === 3) setTimeout(() => document.getElementById('quoteBlue')?.classList.add('visible'), 700);
                    if (sectionIndex === 5) { document.getElementById('contactBtn').classList.add('visible'); setTimeout(() => document.getElementById('quoteContact')?.classList.add('visible'), 600); }
                }
            });
        }, { threshold: 0.3 });
        document.querySelectorAll('section').forEach(section => observer.observe(section));

        document.querySelectorAll('.side-nav-dot').forEach(dot => {
            dot.addEventListener('click', () => { document.getElementById('section-' + dot.dataset.index).scrollIntoView({ behavior: 'smooth' }); });
        });
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) { e.preventDefault(); const target = document.querySelector(this.getAttribute('href')); if (target) target.scrollIntoView({ behavior: 'smooth' }); });
        });

        window.addEventListener('load', () => { setTimeout(() => document.getElementById('loadingScreen').classList.add('hidden'), 800); });

        let currentSection = 0;
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); currentSection = Math.min(currentSection + 1, 5); document.getElementById('section-' + currentSection).scrollIntoView({ behavior: 'smooth' }); }
            else if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); currentSection = Math.max(currentSection - 1, 0); document.getElementById('section-' + currentSection).scrollIntoView({ behavior: 'smooth' }); }
        });

        class OrbitAnimation {
            constructor(containerId) {
                this.container = document.getElementById(containerId);
                if (!this.container) return;
                this.phones = this.container.querySelectorAll('.orbit-phone');
                this.angle = 0;
                this.radius = window.innerWidth < 768 ? 100 : 220;
                this.centerX = window.innerWidth < 768 ? 160 : 350;
                this.centerY = window.innerWidth < 768 ? 160 : 275;
                this.speed = 0.008;
                this.animate();
            }
            animate() {
                this.angle += this.speed;
                this.phones.forEach((phone, index) => {
                    const phoneAngle = this.angle + (index * (Math.PI * 2 / this.phones.length));
                    const x = Math.cos(phoneAngle) * this.radius;
                    const y = Math.sin(phoneAngle) * this.radius * 0.4;
                    const zDepth = Math.sin(phoneAngle);
                    const scale = 0.75 + (zDepth + 1) * 0.15;
                    const zIndex = Math.floor((zDepth + 1) * 10);
                    const phoneWidth = window.innerWidth < 768 ? 80 : 140;
                    const phoneHeight = window.innerWidth < 768 ? 170 : 300;
                    phone.style.transform = 'translate(' + (this.centerX + x - phoneWidth/2) + 'px, ' + (this.centerY + y - phoneHeight/2) + 'px) scale(' + scale + ')';
                    phone.style.zIndex = zIndex;
                    phone.style.opacity = 0.5 + scale * 0.5;
                });
                requestAnimationFrame(() => this.animate());
            }
        }
        new OrbitAnimation('oiOrbit');
        new OrbitAnimation('itauOrbit');
        new OrbitAnimation('globoOrbit');

        class PhoneSlideshow {
            constructor() {
                this.slideshows = document.querySelectorAll('.phone-slideshow');
                this.init();
            }
            init() {
                this.slideshows.forEach((slideshow, index) => {
                    const images = slideshow.querySelectorAll('img');
                    if (images.length <= 1) return;
                    let currentIndex = 0;
                    setTimeout(() => {
                        setInterval(() => {
                            images[currentIndex].classList.remove('active');
                            currentIndex = (currentIndex + 1) % images.length;
                            images[currentIndex].classList.add('active');
                        }, 2500);
                    }, index * 500);
                });
            }
        }
        window.addEventListener('load', () => { setTimeout(() => new PhoneSlideshow(), 1000); });
    </script>
</body>
</html>'''
    return html

def main():
    json_path = "bussines detail for gym/delhi_gyms_enriched_20251208_105108.json"
    output_dir = "generated-gym-websites"
    print("Loading gym data...")
    with open(json_path, 'r', encoding='utf-8') as f:
        gyms = json.load(f)
    print("Found " + str(len(gyms)) + " gyms")
    os.makedirs(output_dir, exist_ok=True)
    successful = 0
    failed = 0
    for i, gym in enumerate(gyms):
        try:
            name = gym.get('original_data', {}).get('name', 'gym_' + str(i))
            slug = slugify(name)
            gym_folder = os.path.join(output_dir, slug)
            os.makedirs(gym_folder, exist_ok=True)
            html = generate_website_html(gym, i)
            html_path = os.path.join(gym_folder, 'index.html')
            with open(html_path, 'w', encoding='utf-8') as f:
                f.write(html)
            successful += 1
            if (i + 1) % 50 == 0:
                print("Progress: " + str(i + 1) + "/" + str(len(gyms)) + " websites generated")
        except Exception as e:
            failed += 1
            print("Error generating website for " + str(name) + ": " + str(e))
    print("\nSuccessfully generated " + str(successful) + " websites")
    print("Failed: " + str(failed))
    print("Output directory: " + output_dir)

if __name__ == "__main__":
    main()
