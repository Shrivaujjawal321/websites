import csv
import os
import re
from pathlib import Path

def sanitize_folder_name(name, area='', index=0):
    """Convert salon name to valid folder name"""
    # Remove special characters and replace spaces with hyphens
    clean = re.sub(r'[^\w\s-]', '', name.lower())
    clean = re.sub(r'[-\s]+', '-', clean).strip('-')

    # Add area to make unique
    if area:
        area_clean = re.sub(r'[^\w\s-]', '', area.lower())
        area_clean = re.sub(r'[-\s]+', '-', area_clean).strip('-')[:20]
        clean = f"{clean[:30]}-{area_clean}"

    return clean[:60]  # Limit length

def generate_services_html(services_list, price_range):
    """Generate HTML for services section"""
    if not services_list or services_list == '':
        return ''

    services = services_list.split(' | ')[:8]  # Take first 8 services
    icons = ['💇', '💅', '🧖', '💄', '✨', '💆', '🌸', '👁️']

    html = ''
    for i, service in enumerate(services):
        icon = icons[i % len(icons)]
        html += f'''
            <div class="service-card">
                <div class="service-icon">{icon}</div>
                <h3 class="service-name">{service}</h3>
                <p class="service-desc">Professional {service.lower()} services by our expert team.</p>
                <div class="service-price">{price_range.split(' - ')[0] if price_range else 'Contact for price'}</div>
            </div>'''
    return html

def generate_gallery_html(services_list):
    """Generate gallery items based on services"""
    if not services_list:
        return ''

    services = services_list.split(' | ')[:8]
    html = ''
    for service in services:
        html += f'''
            <div class="gallery-item"><span>{service}</span></div>'''
    return html

def generate_chatbot_knowledge(salon_data):
    """Generate chatbot knowledge base for the salon"""
    services = salon_data.get('services_list', '').replace(' | ', ', ')

    return f'''
                this.knowledgeBase = {{
                    services: {{
                        keywords: ['service', 'offer', 'do you do', 'treatments', 'what can', 'menu'],
                        response: `We offer a wide range of premium beauty services:\\n\\n{services[:500]}\\n\\nWould you like details about any specific service?`
                    }},
                    pricing: {{
                        keywords: ['price', 'cost', 'how much', 'rate', 'fee', 'charge', 'expensive'],
                        response: `Our service prices range from {salon_data.get('price_range', 'affordable rates')}.\\n\\nPrices vary based on the specific treatment. Would you like a detailed quote?`
                    }},
                    hours: {{
                        keywords: ['hour', 'time', 'open', 'close', 'when', 'schedule', 'timing'],
                        response: `Our salon hours are:\\n\\n📅 {salon_data.get('working_hours', '10 AM - 8 PM')}\\n📅 {salon_data.get('working_days', 'All Days')}\\n📅 Weekly Off: {salon_data.get('weekly_off', 'Sunday')}\\n\\nWe recommend booking appointments in advance!`
                    }},
                    booking: {{
                        keywords: ['book', 'appointment', 'reserve', 'schedule', 'slot', 'available'],
                        response: `I'd love to help you book an appointment! 📅\\n\\nYou can:\\n1. Call us at {salon_data.get('phone', 'our number')}\\n2. Visit us at {salon_data.get('address', 'our location')}\\n3. {salon_data.get('appointment_method', 'Walk-in Welcome')}\\n\\nWhat service would you like to book?`
                    }},
                    location: {{
                        keywords: ['where', 'location', 'address', 'find', 'directions', 'located'],
                        response: `📍 We are located at:\\n\\n{salon_data.get('address', 'Delhi')}\\n\\nArea: {salon_data.get('area', 'Delhi')}\\n\\nWould you like directions?`
                    }},
                    contact: {{
                        keywords: ['contact', 'phone', 'email', 'call', 'reach'],
                        response: `You can reach us through:\\n\\n📞 Phone: {salon_data.get('phone', 'Contact us')}\\n📧 Email: {salon_data.get('email', 'Contact us')}\\n📍 Address: {salon_data.get('address', 'Delhi')}\\n\\nPayment Methods: {salon_data.get('payment_methods', 'Cash, UPI')}`
                    }},
                    about: {{
                        keywords: ['about', 'history', 'team', 'stylist', 'experience', 'who'],
                        response: `{salon_data.get('name', 'Our Salon')} - {salon_data.get('salon_type', 'Unisex')} Salon\\n\\n🏆 {salon_data.get('years_in_business', '10')}+ years of excellence\\n👥 Team of {salon_data.get('team_size', 'expert')} professionals\\n⭐ {salon_data.get('rating', '4.5')} star rating\\n\\nOwner: {salon_data.get('owner_name', 'Our Expert Team')}\\nSpecializations: {salon_data.get('specializations', 'All beauty services')}`
                    }},
                    greeting: {{
                        keywords: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening'],
                        response: `Hello! Welcome to {salon_data.get('name', 'our salon')}! 💫\\n\\nI'm here to help you with:\\n• Service information\\n• Pricing details\\n• Booking appointments\\n• Salon hours & location\\n\\nHow can I assist you today?`
                    }},
                    thanks: {{
                        keywords: ['thank', 'thanks', 'appreciate', 'helpful'],
                        response: `You're welcome! 💖 It's my pleasure to help.\\n\\nIs there anything else you'd like to know about {salon_data.get('name', 'our services')}?`
                    }},
                    bye: {{
                        keywords: ['bye', 'goodbye', 'see you', 'later', 'take care'],
                        response: `Thank you for chatting with us! 👋\\n\\nWe hope to see you soon at {salon_data.get('name', 'our salon')}. Have a beautiful day! 💫`
                    }}
                }};'''

def generate_salon_website(salon_data, template_path, output_path):
    """Generate a customized website for a salon"""

    # Read template
    with open(template_path, 'r', encoding='utf-8') as f:
        template = f.read()

    # Get salon details
    name = salon_data.get('name', 'Beauty Salon')
    owner = salon_data.get('owner_name', 'Expert Team')
    area = salon_data.get('area', 'Delhi')
    salon_type = salon_data.get('salon_type', 'Unisex')
    established = salon_data.get('established_year', '2010')
    years = salon_data.get('years_in_business', '10')
    team_size = salon_data.get('team_size', '5')
    rating = salon_data.get('rating', '4.5')
    phone = salon_data.get('phone', '')
    email = salon_data.get('email', '')
    address = salon_data.get('address', '')
    working_hours = salon_data.get('working_hours', '10:00 AM - 8:00 PM')
    working_days = salon_data.get('working_days', 'All Days')
    weekly_off = salon_data.get('weekly_off', 'Sunday')
    services_list = salon_data.get('services_list', '')
    price_range = salon_data.get('price_range', '')
    specializations = salon_data.get('specializations', '')
    brands = salon_data.get('brands_used', '')
    about = salon_data.get('about_section', '')
    usps = salon_data.get('usps', '')
    instagram = salon_data.get('instagram_handle', '')
    payment_methods = salon_data.get('payment_methods', 'Cash, UPI')

    # Generate short name for logo
    short_name = name.split()[0] if name else 'Salon'

    # Create customized HTML
    html = template

    # Replace title and meta
    html = html.replace('<title>Luxe Salon - Premium Beauty Experience</title>',
                       f'<title>{name} - {salon_type} Salon in {area}</title>')

    # Replace logo/brand name
    html = html.replace('>Luxe<', f'>{short_name}<')
    html = html.replace('Luxe Salon', name)
    html = html.replace('Luxe Assistant', f'{short_name} Assistant')

    # Replace hero section
    html = html.replace('Welcome to Luxe Salon', f'Welcome to {name}')
    html = html.replace('Where Beauty', specializations.split(',')[0] if specializations else 'Premium Beauty')
    html = html.replace('Meets Elegance', f'Services in {area}')

    # Replace about section
    html = html.replace('Crafting Beauty Stories Since 2009', f'Serving {area} Since {established}')
    html = html.replace('At Luxe Salon, we believe that every person deserves to feel beautiful.',
                       about[:200] if about else f'{name} is a premier {salon_type.lower()} salon in {area}.')
    html = html.replace('Our team of passionate stylists and beauty experts are dedicated to',
                       f'Led by {owner}, our team of {team_size} experts are dedicated to')
    html = html.replace('providing personalized services that enhance your natural beauty.',
                       f'providing {specializations.split(",")[0] if specializations else "premium beauty services"}.')

    # Replace experience badge
    html = html.replace('data-target="15"', f'data-target="{years}"')
    html = html.replace('15+', f'{years}+')

    # Replace contact info
    html = html.replace('Mon-Fri: 9AM - 8PM', working_hours)
    html = html.replace('Saturday: 10AM - 6PM', f'{working_days}')
    html = html.replace('Sunday: Closed', f'Weekly Off: {weekly_off}')

    # Replace ratings
    html = html.replace('>4.9<', f'>{rating}<')
    html = html.replace('>500+<', f'>{int(float(years)) * 50}+<')

    # Replace chatbot knowledge base
    chatbot_knowledge = generate_chatbot_knowledge(salon_data)
    html = re.sub(r'this\.knowledgeBase = \{[\s\S]*?\};', chatbot_knowledge, html, count=1)

    # Replace chatbot welcome message
    html = html.replace("Hello! Welcome to Luxe Salon. I'm your virtual beauty assistant. How can I help you today?",
                       f"Hello! Welcome to {name}. I'm your virtual assistant. How can I help you today?")

    # Replace footer year
    html = html.replace('2025 Luxe Salon', f'2025 {name}')

    # Write output
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(html)

    return True

def main():
    base_dir = Path(r"E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\website  design salon")
    csv_path = base_dir / "delhi_salon_ENRICHED.csv"
    template_path = base_dir / "index.html"
    output_dir = base_dir / "portfolios"

    # Create output directory
    output_dir.mkdir(exist_ok=True)

    # Read CSV and generate websites
    successful = 0
    failed = 0

    print(f"Reading CSV from: {csv_path}")
    print(f"Template: {template_path}")
    print(f"Output directory: {output_dir}")
    print("-" * 50)

    used_folders = set()

    with open(csv_path, 'r', encoding='utf-8', errors='ignore') as f:
        reader = csv.DictReader(f)

        for i, row in enumerate(reader):
            try:
                salon_name = row.get('name', f'salon_{i}')
                area = row.get('area', '')
                base_folder = sanitize_folder_name(salon_name, area, i)

                if not base_folder:
                    base_folder = f"salon_{i}"

                # Make folder name unique by adding index if needed
                folder_name = base_folder
                counter = 1
                while folder_name in used_folders:
                    folder_name = f"{base_folder}-{counter}"
                    counter += 1

                used_folders.add(folder_name)

                salon_dir = output_dir / folder_name
                output_path = salon_dir / "index.html"

                # Skip if already exists on disk
                if output_path.exists():
                    successful += 1
                    continue

                generate_salon_website(row, template_path, output_path)
                successful += 1

                if (i + 1) % 500 == 0:
                    print(f"[PROGRESS] Generated {i+1} websites...")

            except Exception as e:
                failed += 1
                if failed <= 10:  # Only show first 10 errors
                    print(f"[ERROR] {i+1}. {row.get('name', 'Unknown')}: {str(e)[:50]}")

    print("-" * 50)
    print(f"COMPLETE!")
    print(f"Successfully generated: {successful}")
    print(f"Failed: {failed}")
    print(f"Output directory: {output_dir}")

if __name__ == "__main__":
    main()
