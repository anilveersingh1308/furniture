import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Calendar, Clock, ArrowLeft, ChevronRight, Bookmark, Tag, Eye, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BlogPostPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  // Blog post data (in production, this would come from API)
  const blogPosts = {
    1: {
      id: 1,
      title: '10 Tips for Choosing the Perfect Sofa for Your Living Room',
      excerpt: 'Finding the right sofa can be overwhelming. Here are 10 essential tips to help you make the perfect choice for your space.',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&h=600&fit=crop',
      category: 'Furniture Tips',
      categorySlug: 'tips',
      author: 'Sarah Johnson',
      authorRole: 'Interior Design Specialist',
      authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      authorBio: 'Sarah has over 10 years of experience in interior design and furniture selection. She helps clients create their dream living spaces.',
      date: '2026-01-15',
      readTime: '8 min read',
      views: 12453,
      likes: 847,
      tags: ['Sofa', 'Living Room', 'Furniture Guide', 'Interior Design'],
      content: `
        <p class="lead">Choosing the perfect sofa for your living room is one of the most important furniture decisions you'll make. A sofa is often the centerpiece of your living space—it's where family gathers, guests are entertained, and countless memories are made.</p>
        
        <div style="background: #f0fdf4; border-left: 4px solid #1a4d2e; padding: 1.25rem 1.5rem; border-radius: 0 0.5rem 0.5rem 0; margin: 2rem 0;">
          <p style="margin: 0; font-weight: 600; color: #1a4d2e; font-size: 1rem;">💡 Quick Tip</p>
          <p style="margin: 0.5rem 0 0 0; color: #374151; line-height: 1.6;">The average sofa lasts 7-15 years. Investing in quality now saves money and hassle in the long run.</p>
        </div>

        <h2>1. Measure Your Space Like a Pro</h2>
        <p>Before you start shopping, measure your living room carefully. Consider not just the area where the sofa will go, but also doorways, hallways, clearance space, and traffic flow patterns.</p>
        
        <ul>
          <li><strong>Check Every Doorway</strong> — Can your dream sofa actually fit through the front door?</li>
          <li><strong>Mind the Gap</strong> — Leave at least 18 inches between sofa and coffee table for easy movement</li>
          <li><strong>Plan Your Pathways</strong> — Keep walkways clear so your room flows naturally</li>
          <li><strong>Think Proportions</strong> — A sofa should anchor the room, not swallow it whole</li>
        </ul>
        
        <blockquote>A common mistake is falling in love with a sofa in a large showroom, only to find it dominates your actual living space. Always measure twice!</blockquote>
        
        <h2>2. Match Your Sofa to Your Life</h2>
        <p>Think honestly about how you'll use your sofa daily. Your lifestyle should directly influence your choice of materials and construction.</p>
        
        <ul>
          <li><strong>Got Kids or Pets?</strong> — Go for stain-resistant performance fabrics that handle life's messes</li>
          <li><strong>Love Movie Nights?</strong> — A sectional with chaise gives everyone room to sprawl</li>
          <li><strong>Host Often?</strong> — Consider a sleeper sofa so guests always have a comfy bed</li>
          <li><strong>Work From Home?</strong> — Firmer cushions save your back during those long days</li>
        </ul>
        
        <h2>3. Get the Size Right</h2>
        <p>Sofa sizes vary significantly. A loveseat measures 52-70 inches and works best for small spaces. Standard 3-seaters (72-86 inches) fit most rooms. Large sofas (87-96 inches) suit spacious rooms and larger families, while sectionals work well in open floor plans.</p>
        
        <h2>4. Sit Before You Commit</h2>
        <p>Never buy a sofa without sitting on it. Sit for at least 10 minutes to truly assess comfort. Check if your feet touch the ground comfortably, test the back support, and lie down if you plan to nap on it.</p>
        
        <div style="background: #fef3c7; border-left: 4px solid #f5a623; padding: 1.25rem 1.5rem; border-radius: 0 0.5rem 0.5rem 0; margin: 2rem 0;">
          <p style="margin: 0; font-weight: 600; color: #92400e; font-size: 1rem;">⚠️ Showroom Tip</p>
          <p style="margin: 0.5rem 0 0 0; color: #374151; line-height: 1.6;">Don't be embarrassed to lie down or curl up on a sofa in the store. Salespeople expect this—it's the only way to know if you'll be comfortable at home!</p>
        </div>
        
        <h2>5. Don't Skimp on the Frame</h2>
        <p>The frame is the foundation of a long-lasting sofa. Look for kiln-dried hardwood (oak, maple, or ash), corner blocks for stability, and eight-way hand-tied springs. Avoid sofas with particleboard, plastic, or metal frames.</p>
        
        <h2>6. Choose Cushions That Last</h2>
        <p>Cushion construction affects both comfort and longevity:</p>
        <ul>
          <li><strong>High-Resilience Foam</strong> — Bounces back year after year without sagging</li>
          <li><strong>Down-Wrapped Foam</strong> — The best of both worlds: plush comfort with solid support</li>
          <li><strong>Pure Down Fill</strong> — Cloud-like softness, but you'll be fluffing regularly</li>
          <li><strong>Polyester Fill</strong> — Easy on the wallet, but may flatten sooner</li>
        </ul>
        
        <h2>7. Find Your Perfect Fabric</h2>
        <p>Your fabric choice impacts aesthetics, comfort, and maintenance. Performance fabrics offer stain resistance for families. Leather ages beautifully and cleans easily. Velvet provides a luxurious look, while linen is breathable and casual. Microfiber offers durability at a budget-friendly price.</p>
        
        <h2>8. Pick a Style That Speaks to You</h2>
        <p>Your sofa should complement your room's aesthetic. Modern styles feature clean lines and low profiles. Traditional designs include rolled arms and tufted backs. Mid-century pieces have tapered legs and minimalist designs. Transitional combines traditional comfort with modern simplicity.</p>
        
        <h2>9. Inspect the Little Things</h2>
        <p>Quality is in the details. Examine seams for straight, even stitching. Check that patterns align across cushions. Ensure legs are sturdy and properly attached. Verify cushions fit snugly without gaps and the bottom is finished with dust cover fabric.</p>
        
        <h2>10. Know What You're Willing to Spend</h2>
        <p>A good sofa is an investment. Budget sofas ($500-$1,000) last 3-5 years. Mid-range options ($1,000-$2,500) last 5-10 years. Premium sofas ($2,500-$5,000) last 15+ years, while luxury pieces ($5,000+) become heirloom quality.</p>
        
        <p>Consider cost per year: a $2,000 sofa lasting 10 years costs $200/year, while a $500 sofa lasting 3 years costs $167/year but requires more frequent replacement.</p>
        
        <h2>Final Thoughts</h2>
        <p>Taking time to consider these factors will help you find a sofa you'll love for years. Remember, a sofa is more than just furniture—it's where life happens. Don't rush the decision.</p>
        
        <div style="background: linear-gradient(135deg, #1a4d2e 0%, #143d24 100%); padding: 2rem; border-radius: 0.75rem; margin: 2rem 0; text-align: center; color: white;">
          <p style="font-size: 1.25rem; font-weight: 700; margin: 0 0 0.5rem 0;">Ready to Find Your Perfect Sofa?</p>
          <p style="margin: 0; opacity: 0.9; line-height: 1.6;">At ShopEmore, our furniture specialists are always available to help you find the perfect sofa for your home.</p>
        </div>
      `,
    },
    2: {
      id: 2,
      title: '2026 Interior Design Trends You Need to Know',
      excerpt: 'Discover the hottest interior design trends that are shaping homes this year, from sustainable materials to bold colors.',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=600&fit=crop',
      category: 'Trends',
      categorySlug: 'trends',
      author: 'Michael Chen',
      authorRole: 'Design Trend Analyst',
      authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      authorBio: 'Michael tracks global design movements and translates them into practical home styling advice.',
      date: '2026-01-10',
      readTime: '7 min read',
      views: 9872,
      likes: 634,
      tags: ['Trends', '2026', 'Interior Design', 'Home Decor'],
      content: `
        <p class="lead">As we embrace 2026, exciting new trends are emerging in interior design. From sustainable choices to bold aesthetic statements, here's what's shaping homes this year—and how you can incorporate these trends into your space.</p>
        
        <h2>1. Sustainability Takes Center Stage</h2>
        <p>Sustainability isn't just a trend—it's becoming the standard. Consumers are increasingly demanding furniture made from responsibly sourced materials.</p>
        
        <ul>
          <li><strong>Reclaimed Wood is Having a Moment</strong> — Every piece tells a unique story with natural character</li>
          <li><strong>Bamboo & Rattan are Everywhere</strong> — Renewable, beautiful, and surprisingly versatile</li>
          <li><strong>Recycled Materials Go Glam</strong> — Old plastics and metals become stunning modern designs</li>
          <li><strong>Natural Fabrics Feel Better</strong> — Hemp, organic cotton, and certified textiles for conscious comfort</li>
          <li><strong>Cork is the New Cool</strong> — Sustainable, antimicrobial, and seriously stylish</li>
        </ul>
        
        <div style="background: #1a4d2e; color: white; padding: 1.5rem 2rem; border-radius: 0.75rem; margin: 2rem 0; text-align: center;">
          <p style="font-size: 2.5rem; font-weight: 800; margin: 0; line-height: 1;">73%</p>
          <p style="margin: 0.5rem 0 0 0; opacity: 0.9;">of consumers say sustainability influences their furniture purchasing decisions</p>
        </div>
        
        <h2>2. Say Goodbye to Cool Gray</h2>
        <p>Cool grays are making way for warmer, more nurturing tones. Terracotta, sage green, mushroom, burgundy, and caramel create spaces that feel nurturing and connected to the natural world.</p>
        
        <h2>3. Curves Are Making a Comeback</h2>
        <p>Sharp angles are softening. 2026 is all about organic shapes—curved sofas that encourage conversation, arched mirrors adding architectural interest, and sculptural chairs that double as art pieces.</p>
        
        <h2>4. One Room, Many Uses</h2>
        <p>With hybrid work here to stay, homes need to serve multiple purposes:</p>
        <ul>
          <li><strong>Desks That Disappear</strong> — Work surfaces that fold away when the day is done</li>
          <li><strong>Furniture That Flexes</strong> — Modular seating that adapts to any occasion</li>
          <li><strong>Secret Storage Spaces</strong> — Ottomans, benches, and beds hiding clever compartments</li>
          <li><strong>Dividers That Don't Box You In</strong> — Flexible screens that create zones without walls</li>
        </ul>
        
        <div style="background: #eff6ff; border-left: 4px solid #3b82f6; padding: 1.25rem 1.5rem; border-radius: 0 0.5rem 0.5rem 0; margin: 2rem 0;">
          <p style="margin: 0; font-weight: 600; color: #1e40af; font-size: 1rem;">📊 Work-From-Home Insight</p>
          <p style="margin: 0.5rem 0 0 0; color: #374151; line-height: 1.6;">68% of professionals now work hybrid schedules, driving unprecedented demand for adaptable home furniture.</p>
        </div>
        
        <h2>5. Perfectly Imperfect is the New Perfect</h2>
        <p>The perfectly coordinated room is out. Character is in. Mix vintage finds with modern pieces, embrace imperfection and patina, incorporate family heirlooms, and shop secondhand to reduce environmental impact.</p>
        
        <blockquote>The most interesting homes in 2026 feel collected over time, not purchased all at once. Every piece should have a story.</blockquote>
        
        <h2>6. Let Your Lighting Steal the Show</h2>
        <p>Lighting is becoming a focal point rather than an afterthought:</p>
        <ul>
          <li><strong>Sculptural Pendants</strong> — Art pieces that just happen to glow</li>
          <li><strong>Oversized Floor Lamps</strong> — Bold statements that command attention</li>
          <li><strong>Layered Light Plans</strong> — Mix ambient, task, and accent for depth</li>
          <li><strong>Smart Systems</strong> — Color temperatures that shift with your day</li>
        </ul>
        
        <h2>7. Bring the Outdoors Inside</h2>
        <p>Bringing the outdoors in continues to grow. Living walls and vertical gardens, natural materials like stone, wood, and wool, large windows with indoor-outdoor flow, and water features are all becoming more popular.</p>
        
        <h2>How to Incorporate These Trends</h2>
        <p>You don't need a complete renovation. Start small by adding curved throw pillows or organic-shaped accessories. Swap color accents by introducing warm tones through textiles. Add one statement piece like a sculptural chair or unique light fixture. Shop sustainably by choosing quality over quantity.</p>
        
        <h2>Conclusion</h2>
        <p>These trends reflect a broader shift toward mindful, personal, and sustainable living. The best interiors in 2026 are those that tell a story, create meaningful spaces, and consider our impact on the planet.</p>
        
        <div style="background: linear-gradient(135deg, #1a4d2e 0%, #143d24 100%); padding: 2rem; border-radius: 0.75rem; margin: 2rem 0; text-align: center; color: white;">
          <p style="font-size: 1.25rem; font-weight: 700; margin: 0 0 0.5rem 0;">Explore 2026's Trending Collections</p>
          <p style="margin: 0; opacity: 0.9; line-height: 1.6;">Shop our curated collections at ShopEmore to find pieces that align with these trends.</p>
        </div>
      `,
    },
    3: {
      id: 3,
      title: 'How to Create a Cozy Bedroom Retreat',
      excerpt: 'Transform your bedroom into a peaceful sanctuary with these simple design tips and furniture recommendations.',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&h=600&fit=crop',
      category: 'Interior Design',
      categorySlug: 'design',
      author: 'Emily Davis',
      authorRole: 'Sleep & Wellness Designer',
      authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      authorBio: 'Emily specializes in creating bedroom environments that promote rest, relaxation, and rejuvenation.',
      date: '2026-01-05',
      readTime: '6 min read',
      views: 7654,
      likes: 521,
      tags: ['Bedroom', 'Relaxation', 'Sleep', 'Sanctuary'],
      content: `
        <p class="lead">Your bedroom should be more than just a place to sleep—it should be a sanctuary where you can escape the stresses of daily life and truly recharge. Here's how to transform your bedroom into the cozy retreat you deserve.</p>
        
        <div style="background: #1a4d2e; color: white; padding: 1.5rem 2rem; border-radius: 0.75rem; margin: 2rem 0; text-align: center;">
          <p style="font-size: 1.75rem; font-weight: 700; margin: 0;">57%</p>
          <p style="margin: 0.25rem 0 0 0; opacity: 0.9;">improvement in sleep quality with a well-designed bedroom</p>
        </div>
        
        <h2>1. Your Bed is Everything—Choose Wisely</h2>
        <p>Your bed is the centerpiece of your bedroom. Invest in quality pieces that will serve you for years:</p>
        <ul>
          <li><strong>Get the Mattress Right First</strong> — This is where your sleep quality lives or dies</li>
          <li><strong>Don't Forget the Headboard</strong> — An upholstered frame adds instant warmth and style</li>
          <li><strong>Size Matters Here</strong> — Leave room to actually walk around your bed</li>
        </ul>
        
        <h2>2. Layer Like a Luxury Hotel</h2>
        <p>Luxurious bedding creates that hotel-like feel everyone loves. Follow this simple layering formula:</p>
        <ul>
          <li><strong>Start with Great Sheets</strong> — 300+ thread count in cotton or linen feels divine</li>
          <li><strong>Add Cozy Warmth</strong> — A plush duvet suited to your climate is a must</li>
          <li><strong>Pile on the Pillows</strong> — Mix sizes for that magazine-worthy look</li>
          <li><strong>Finish with a Throw</strong> — That casually draped blanket completes the vibe</li>
        </ul>
        
        <h2>3. Master Your Lighting Game</h2>
        <p>Proper lighting is essential for a restful atmosphere. Think in three layers:</p>
        <ul>
          <li><strong>Block Out the World</strong> — Blackout curtains are non-negotiable for quality sleep</li>
          <li><strong>Set the Mood</strong> — Dimmable bedside lamps let you wind down properly</li>
          <li><strong>Go Warm, Not Bright</strong> — 2700K bulbs tell your brain it's time to relax</li>
        </ul>
        
        <div style="background: #fef3c7; border-left: 4px solid #f5a623; padding: 1.25rem 1.5rem; border-radius: 0 0.5rem 0.5rem 0; margin: 1.5rem 0;">
          <p style="margin: 0 0 0.5rem 0; font-weight: 600; color: #92400e;">Pro Tip</p>
          <p style="margin: 0;">Combine ambient, task, and accent lighting for a balanced, adaptable bedroom atmosphere that works for any activity or mood.</p>
        </div>
        
        <h2>4. Clear the Clutter, Clear Your Mind</h2>
        <p>A tidy space promotes a calm mind. Keep your bedroom organized with these strategies:</p>
        <ul>
          <li><strong>Build in Smart Storage</strong> — Dressers and nightstands with drawers hide the mess</li>
          <li><strong>Keep Surfaces Sacred</strong> — If it doesn't help you sleep, it doesn't belong here</li>
          <li><strong>Pretty Boxes to the Rescue</strong> — Corral small items in decorative containers</li>
          <li><strong>One In, One Out</strong> — The golden rule of clutter-free living</li>
        </ul>
        
        <h2>5. Texture is Your Secret Weapon</h2>
        <p>Texture creates comfort and visual interest throughout the room:</p>
        <ul>
          <li><strong>A Rug That Hugs Your Feet</strong> — Plush landing beside the bed feels amazing</li>
          <li><strong>Pillows That Pop</strong> — Velvet or chenille adds instant luxury</li>
          <li><strong>Drapes That Flow</strong> — Soft curtains soften every hard edge</li>
          <li><strong>A Bench with Purpose</strong> — Seating at the foot of bed looks and works great</li>
        </ul>
        
        <h2>6. Paint Your Room for Sleep</h2>
        <p>Color significantly impacts mood. For bedrooms, opt for soft, muted tones that promote relaxation. Soft blues, sage greens, and lavender are excellent choices. Avoid bright, stimulating colors like red or orange in your sleep space.</p>
        
        <h2>7. Let Nature In</h2>
        <p>Natural elements enhance tranquility and bring life to your space:</p>
        <ul>
          <li><strong>Easy-Care Plants</strong> — Snake plants and pothos thrive on neglect</li>
          <li><strong>Fresh Flowers</strong> — Natural beauty and fragrance on your nightstand</li>
          <li><strong>Wood Furniture</strong> — Nothing beats the warmth of natural grain</li>
          <li><strong>Stone & Ceramic</strong> — Organic touches that ground the space</li>
        </ul>
        
        <h2>8. Banish the Screens</h2>
        <p>For better sleep and true relaxation, keep screens out of the bedroom. Replace your phone alarm with a traditional alarm clock, create a cozy reading corner, and keep a journal for evening reflection instead of scrolling.</p>
        
        <div style="background: #f0fdf4; border-left: 4px solid #1a4d2e; padding: 1.25rem 1.5rem; border-radius: 0 0.5rem 0.5rem 0; margin: 1.5rem 0;">
          <p style="margin: 0 0 0.5rem 0; font-weight: 600; color: #1a4d2e;">Remember</p>
          <p style="margin: 0;">Creating a cozy bedroom retreat doesn't require a complete overhaul. Start with one or two changes and gradually build your sanctuary.</p>
        </div>
        
        <h2>Conclusion</h2>
        <p>The investment in your sleep environment pays dividends in your daily energy and wellbeing. A well-designed bedroom supports better sleep, reduces stress, and creates a personal retreat you'll look forward to every night.</p>
        
        <div style="background: linear-gradient(135deg, #1a4d2e 0%, #143d24 100%); padding: 2rem; border-radius: 0.75rem; margin: 2rem 0; text-align: center; color: white;">
          <p style="font-size: 1.25rem; font-weight: 700; margin: 0 0 0.5rem 0;">Create Your Perfect Sleep Sanctuary</p>
          <p style="margin: 0; opacity: 0.9;">Browse our bedroom collection for beds, bedding, and accessories designed for ultimate comfort.</p>
        </div>
      `,
    },
    4: {
      id: 4,
      title: "DIY Furniture Restoration: A Beginner's Guide",
      excerpt: "Learn the basics of furniture restoration and give new life to your old pieces with these step-by-step instructions.",
      image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=1200&h=600&fit=crop',
      category: 'DIY Projects',
      categorySlug: 'diy',
      author: 'David Wilson',
      authorRole: 'Master Craftsman',
      authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      authorBio: 'David has restored hundreds of furniture pieces over his 25-year career and loves teaching others the craft.',
      date: '2026-01-01',
      readTime: '10 min read',
      views: 5432,
      likes: 389,
      tags: ['DIY', 'Restoration', 'Upcycling', 'Woodworking'],
      content: `
        <p class="lead">There's something deeply satisfying about bringing an old piece of furniture back to life. Whether it's a family heirloom or a thrift store find, furniture restoration is a rewarding skill that anyone can learn. Here's your complete beginner's guide.</p>
        
        <h2>Why Should You Restore Instead of Replace?</h2>
        <p>Restoration offers benefits beyond just saving an old piece:</p>
        <ul>
          <li><strong>Your Wallet Will Thank You</strong> — Vintage gems cost a fraction of new retail prices</li>
          <li><strong>Save the Planet, One Piece at a Time</strong> — Keep quality furniture out of landfills</li>
          <li><strong>Own Something Truly Unique</strong> — Your restored piece tells a story no one else has</li>
          <li><strong>It's Surprisingly Relaxing</strong> — Working with your hands melts away stress</li>
        </ul>
        
        <h2>Your Beginner's Toolkit</h2>
        <p>You don't need an elaborate workshop to get started. Here are the basics:</p>
        <ul>
          <li>Sandpaper in 80, 120, and 220 grits</li>
          <li>Wood filler or putty for repairs</li>
          <li>Paintbrushes and foam rollers</li>
          <li>Drop cloths and painter's tape</li>
          <li>Screwdrivers and basic hardware</li>
          <li>Clean rags and tack cloths</li>
          <li>Safety glasses and dust mask</li>
          <li>Wood glue and clamps</li>
        </ul>
        
        <div style="background: #f0fdf4; border-left: 4px solid #1a4d2e; padding: 1.25rem 1.5rem; border-radius: 0 0.5rem 0.5rem 0; margin: 1.5rem 0;">
          <p style="margin: 0 0 0.5rem 0; font-weight: 600; color: #1a4d2e;">Tip</p>
          <p style="margin: 0;">Start with simple projects like a small side table or chair before tackling complex pieces. Build your skills gradually.</p>
        </div>
        
        <h2>Follow These 6 Steps to Restoration Success</h2>
        
        <h3>Step 1: Get to Know Your Piece</h3>
        <p>Before starting, examine the furniture carefully. Check the structure, identify the wood type, evaluate the current finish, and note any damage areas that need attention.</p>
        
        <h3>Step 2: Give It a Good Scrub</h3>
        <p>Remove years of grime with dish soap and water. Use a soft brush for crevices. Let the piece dry completely—at least 24 hours—before proceeding.</p>
        
        <h3>Step 3: Fix What's Broken</h3>
        <p>Fix loose joints with wood glue and clamps. Fill scratches, dents, and holes with wood putty. Allow repairs to cure fully before moving on.</p>
        
        <h3>Step 4: Sand It Smooth</h3>
        <p>Progress through grits: start with 80, move to 120, finish with 220. Always sand with the grain, never against it. Remove dust with a tack cloth.</p>
        
        <h3>Step 5: Pick Your Perfect Finish</h3>
        <p>Your finish choice depends on the look you want and your skill level:</p>
        <ul>
          <li><strong>Paint</strong> — Hides flaws beautifully and super beginner-friendly</li>
          <li><strong>Stain</strong> — Shows off that gorgeous wood grain; some practice helps</li>
          <li><strong>Chalk Paint</strong> — Instant vintage vibes with almost no prep needed</li>
          <li><strong>Polyurethane</strong> — Rock-solid protection; worth learning to apply</li>
        </ul>
        
        <h3>Step 6: Bring It All Together</h3>
        <p>Apply thin, even coats. Allow full drying time between coats. Lightly sand between coats for best adhesion. Most finishes need 2-3 coats for durability.</p>
        
        <div style="background: #fef3c7; border-left: 4px solid #f5a623; padding: 1.25rem 1.5rem; border-radius: 0 0.5rem 0.5rem 0; margin: 1.5rem 0;">
          <p style="margin: 0 0 0.5rem 0; font-weight: 600; color: #92400e;">Common Mistakes to Avoid</p>
          <ul style="margin: 0.5rem 0 0 0; padding-left: 1.5rem;">
            <li>Skipping the cleaning step</li>
            <li>Not letting repairs cure fully (24 hours minimum)</li>
            <li>Sanding against the grain</li>
            <li>Applying coats too thick</li>
            <li>Not allowing proper drying time between coats</li>
            <li>Working in humid conditions</li>
          </ul>
        </div>
        
        <h2>Know When to Call in the Pros</h2>
        <p>Some situations require expert help:</p>
        <ul>
          <li><strong>Precious Antiques</strong> — One wrong move and you've tanked the value</li>
          <li><strong>Serious Structural Damage</strong> — If it wobbles more than it should, get help</li>
          <li><strong>Specialized Work</strong> — Recaning, reupholstery, and veneer need trained hands</li>
          <li><strong>Lead Paint</strong> — Pre-1978 pieces are hazardous and need safe removal</li>
        </ul>
        
        <h2>Conclusion</h2>
        <p>Furniture restoration is a journey of patience and learning. Start simple, be patient, and enjoy the process. The satisfaction of seeing a neglected piece transformed into something beautiful is truly unmatched.</p>
        
        <div style="background: linear-gradient(135deg, #1a4d2e 0%, #143d24 100%); padding: 2rem; border-radius: 0.75rem; margin: 2rem 0; text-align: center; color: white;">
          <p style="font-size: 1.25rem; font-weight: 700; margin: 0 0 0.5rem 0;">Ready to Start Restoring?</p>
          <p style="margin: 0; opacity: 0.9;">Browse our collection of restoration supplies and vintage-inspired furniture pieces at ShopEmore.</p>
        </div>
      `,
    },
    5: {
      id: 5,
      title: 'Small Space Solutions: Maximizing Your Apartment',
      excerpt: "Living in a small space doesn't mean sacrificing style. Discover furniture solutions that work for compact homes.",
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&h=600&fit=crop',
      category: 'Furniture Tips',
      categorySlug: 'tips',
      author: 'Sarah Johnson',
      authorRole: 'Interior Design Specialist',
      authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      authorBio: 'Sarah specializes in maximizing small spaces without compromising on style or function.',
      date: '2025-12-28',
      readTime: '5 min read',
      views: 8234,
      likes: 567,
      tags: ['Small Space', 'Apartment', 'Organization', 'Compact Living'],
      content: `
        <p class="lead">Urban living often means making the most of limited square footage. But small spaces don't have to feel cramped or cluttered. With the right furniture choices and design strategies, your apartment can feel spacious, stylish, and functional.</p>
        
        <div style="background: #1a4d2e; color: white; padding: 1.5rem 2rem; border-radius: 0.75rem; margin: 2rem 0; text-align: center;">
          <p style="font-size: 1.75rem; font-weight: 700; margin: 0;">65%</p>
          <p style="margin: 0.25rem 0 0 0; opacity: 0.9;">of urban dwellers live in spaces under 600 square feet</p>
        </div>
        
        <h2>1. Make Every Piece Work Double Duty</h2>
        <p>Every piece should earn its place by serving multiple purposes:</p>
        <ul>
          <li><strong>Sofa Beds Are Lifesavers</strong> — Living room by day, guest suite by night</li>
          <li><strong>Ottomans That Hide Secrets</strong> — Sit, prop your feet, store your stuff</li>
          <li><strong>Tables That Grow</strong> — Compact for two, expandable for dinner parties</li>
          <li><strong>Murphy Beds Are Magic</strong> — Fold it up and reclaim your entire room</li>
        </ul>
        
        <h2>2. Think Up, Not Out</h2>
        <p>When floor space is limited, look up. Vertical space is often underutilized:</p>
        <ul>
          <li><strong>Go Tall with Bookcases</strong> — Stack storage high without eating floor space</li>
          <li><strong>Float Your Shelves</strong> — Wall-mounted storage keeps floors clear</li>
          <li><strong>Hang Your Plants</strong> — Greenery that doesn't steal counter space</li>
          <li><strong>Use Your Doors</strong> — Over-door organizers unlock hidden storage</li>
        </ul>
        
        <h2>3. Let There Be Light (Colors)</h2>
        <p>Light reflects and creates the illusion of more space. Choose white or light-colored walls, light wood furniture, mirrors to reflect light and views, and sheer curtains that let natural light through.</p>
        
        <div style="background: #eff6ff; border-left: 4px solid #3b82f6; padding: 1.25rem 1.5rem; border-radius: 0 0.5rem 0.5rem 0; margin: 1.5rem 0;">
          <p style="margin: 0 0 0.5rem 0; font-weight: 600; color: #1e40af;">Mirror Magic</p>
          <p style="margin: 0;">Strategically placed mirrors can effectively double the perceived size of a room by reflecting light and views.</p>
        </div>
        
        <h2>4. Size Down Your Furniture</h2>
        <p>Size matters in small spaces. Look for apartment-sized alternatives:</p>
        <ul>
          <li><strong>Slim Down Your Sofa</strong> — Under 80 inches fits small rooms perfectly</li>
          <li><strong>Round Tables Win</strong> — A 42-inch circle beats a bulky rectangle</li>
          <li><strong>Skip the Arms</strong> — Armless chairs save precious inches everywhere</li>
          <li><strong>Go Low with Beds</strong> — Low-profile frames make ceilings feel higher</li>
        </ul>
        
        <h2>5. Create Rooms Without Walls</h2>
        <p>Define areas without walls using these simple techniques:</p>
        <ul>
          <li><strong>Rugs Define Spaces</strong> — Different rugs create instant visual zones</li>
          <li><strong>Shelves as Dividers</strong> — Open bookcases separate without blocking light</li>
          <li><strong>Lighting Sets the Mood</strong> — Different fixtures signal different areas</li>
          <li><strong>Arrange with Intention</strong> — Furniture placement naturally suggests boundaries</li>
        </ul>
        
        <h2>6. Hide Your Storage in Plain Sight</h2>
        <p>Hidden storage is your best friend in small spaces:</p>
        <ul>
          <li><strong>Beds That Store</strong> — Drawers underneath hold linens and off-season clothes</li>
          <li><strong>Coffee Tables with Secrets</strong> — Compartments hide all the clutter</li>
          <li><strong>Benches That Open</strong> — Entry seating with hidden bins inside</li>
          <li><strong>Elegant Console Cabinets</strong> — Beautiful organization at your entryway</li>
        </ul>
        
        <div style="background: #f0fdf4; border-left: 4px solid #1a4d2e; padding: 1.25rem 1.5rem; border-radius: 0 0.5rem 0.5rem 0; margin: 1.5rem 0;">
          <p style="margin: 0 0 0.5rem 0; font-weight: 600; color: #1a4d2e;">Design Principle</p>
          <p style="margin: 0;">Every surface should serve a purpose, and every storage opportunity should be maximized. Think of your space as a puzzle where each piece must fit perfectly.</p>
        </div>
        
        <h2>Conclusion</h2>
        <p>Small space living is an opportunity for creativity. By choosing the right furniture and employing smart design strategies, you can create a home that feels both spacious and uniquely yours. Embrace the challenge and enjoy the satisfaction of a well-organized, beautiful compact home.</p>
        
        <div style="background: linear-gradient(135deg, #1a4d2e 0%, #143d24 100%); padding: 2rem; border-radius: 0.75rem; margin: 2rem 0; text-align: center; color: white;">
          <p style="font-size: 1.25rem; font-weight: 700; margin: 0 0 0.5rem 0;">Shop Small Space Solutions</p>
          <p style="margin: 0; opacity: 0.9;">Browse our collection of furniture designed specifically for compact living.</p>
        </div>
      `,
    },
    6: {
      id: 6,
      title: 'Sustainable Furniture: Making Eco-Friendly Choices',
      excerpt: 'Learn about sustainable furniture options and how to make environmentally conscious decisions for your home.',
      image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=1200&h=600&fit=crop',
      category: 'Trends',
      categorySlug: 'trends',
      author: 'Emily Davis',
      authorRole: 'Sustainability Advocate',
      authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      authorBio: 'Emily is passionate about helping consumers make environmentally responsible furniture choices.',
      date: '2025-12-20',
      readTime: '8 min read',
      views: 6123,
      likes: 445,
      tags: ['Sustainability', 'Eco-Friendly', 'Green Living', 'Responsible Consumption'],
      content: `
        <p class="lead">The furniture industry has a significant environmental impact. From deforestation to carbon emissions, the choices we make when furnishing our homes matter. Here's how to make sustainable furniture choices without sacrificing style or quality.</p>
        
        <div style="background: #1a4d2e; color: white; padding: 1.5rem 2rem; border-radius: 0.75rem; margin: 2rem 0; text-align: center;">
          <p style="font-size: 1.75rem; font-weight: 700; margin: 0;">12 Million Tons</p>
          <p style="margin: 0.25rem 0 0 0; opacity: 0.9;">of furniture sent to US landfills every year</p>
        </div>
        
        <h2>The Real Cost of Cheap Furniture</h2>
        <p>The furniture industry creates significant environmental challenges:</p>
        <ul>
          <li><strong>Forests Are Disappearing</strong> — Mass production drives devastating habitat loss</li>
          <li><strong>Your Air Quality Suffers</strong> — Synthetic materials off-gas toxic compounds into your home</li>
          <li><strong>Landfills Are Overflowing</strong> — Fast furniture becomes fast waste</li>
          <li><strong>Carbon Costs Add Up</strong> — Shipping furniture globally has a huge footprint</li>
        </ul>
        
        <h2>What Actually Makes Furniture Eco-Friendly?</h2>
        
        <h3>Materials That Matter</h3>
        <p>Look for furniture made from responsibly sourced materials:</p>
        <ul>
          <li><strong>FSC-Certified Wood</strong> — The gold standard for responsible forestry</li>
          <li><strong>Reclaimed Wood</strong> — Beautiful history with zero new tree cutting</li>
          <li><strong>Bamboo</strong> — Grows back in months, not decades</li>
          <li><strong>Recycled Metals</strong> — Skip the mining, keep the style</li>
          <li><strong>Natural Fabrics</strong> — Organic cotton, hemp, and wool beat synthetics every time</li>
        </ul>
        
        <h3>How It's Made Matters Too</h3>
        <p>Consider how the furniture is made:</p>
        <ul>
          <li><strong>Low-VOC Finishes</strong> — Breathe easier with healthier coatings</li>
          <li><strong>Less Packaging</strong> — Good brands cut the waste at every step</li>
          <li><strong>Made Locally</strong> — Shorter shipping = smaller carbon footprint</li>
          <li><strong>Fair Labor</strong> — Ethical treatment from start to finish</li>
        </ul>
        
        <div style="background: #f0fdf4; border-left: 4px solid #1a4d2e; padding: 1.25rem 1.5rem; border-radius: 0 0.5rem 0.5rem 0; margin: 1.5rem 0;">
          <p style="margin: 0 0 0.5rem 0; font-weight: 600; color: #1a4d2e;">Certifications to Look For</p>
          <p style="margin: 0;"><strong>FSC</strong> (Forest Stewardship Council) for sustainable forestry. <strong>GREENGUARD</strong> for low chemical emissions. <strong>GOTS</strong> (Global Organic Textile Standard) for organic fabrics. <strong>Cradle to Cradle</strong> for circular economy design.</p>
        </div>
        
        <h2>How to Shop Smarter</h2>
        
        <h3>Spend More Now, Save More Later</h3>
        <p>The most sustainable piece of furniture is one that lasts. A $300 sofa that needs replacing every 5 years costs $900 over 15 years. A $1,500 quality sofa that lasts 15+ years is actually more economical—and creates far less waste.</p>
        
        <h3>Secondhand is First Choice</h3>
        <p>Vintage and pre-owned furniture has zero new environmental impact. Plus, older furniture was often made with solid wood and superior craftsmanship that's increasingly rare in modern mass production.</p>
        
        <h3>Vote with Your Wallet</h3>
        <p>Research companies' environmental practices. Many brands now publish sustainability reports and use certified materials. Look for transparency about sourcing and manufacturing processes.</p>
        
        <div style="background: #fef3c7; border-left: 4px solid #f5a623; padding: 1.25rem 1.5rem; border-radius: 0 0.5rem 0.5rem 0; margin: 1.5rem 0;">
          <p style="margin: 0 0 0.5rem 0; font-weight: 600; color: #92400e;">Consider End of Life</p>
          <p style="margin: 0;">Before purchasing, think about what happens when you're done with the piece. Can it be recycled, donated, or composted? Avoid furniture that will inevitably end up in a landfill.</p>
        </div>
        
        <h2>Your Choices Create Real Change</h2>
        <p>Small decisions add up to big environmental impact. By choosing sustainable furniture, you're helping to reduce deforestation, keep furniture out of landfills, support responsible manufacturing, and create demand for eco-friendly alternatives.</p>
        
        <p>80% of discarded furniture could be reused or recycled instead of being sent to landfills. Every sustainable choice you make helps shift the industry toward better practices.</p>
        
        <h2>Conclusion</h2>
        <p>Every furniture purchase is an opportunity to make a positive environmental choice. By choosing sustainable options, you're not just furnishing your home—you're investing in the planet's future. The good news is that sustainable furniture has never been more stylish, accessible, or affordable.</p>
        
        <div style="background: linear-gradient(135deg, #1a4d2e 0%, #143d24 100%); padding: 2rem; border-radius: 0.75rem; margin: 2rem 0; text-align: center; color: white;">
          <p style="font-size: 1.25rem; font-weight: 700; margin: 0 0 0.5rem 0;">Shop Our Sustainable Collection</p>
          <p style="margin: 0; opacity: 0.9;">Explore ShopEmore's eco-friendly furniture options—quality pieces that are good for your home and the planet.</p>
        </div>
      `,
    },
  };

  const post = blogPosts[id] || blogPosts[1];

  // Get related posts (same category, excluding current)
  const relatedPosts = Object.values(blogPosts)
    .filter(p => p.id !== post.id && p.categorySlug === post.categorySlug)
    .slice(0, 2);

  // If not enough same-category posts, add from other categories
  if (relatedPosts.length < 2) {
    const additionalPosts = Object.values(blogPosts)
      .filter(p => p.id !== post.id && !relatedPosts.some(rp => rp.id === p.id))
      .slice(0, 2 - relatedPosts.length);
    relatedPosts.push(...additionalPosts);
  }

  const handleShare = (platform) => {
    const url = globalThis.location.href;
    const text = post.title;
    
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`,
    };
    
    globalThis.open(shareUrls[platform], '_blank', 'width=600,height=400');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(globalThis.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header />
      
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-gray-600 hover:text-[#1a4d2e]">Home</Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <Link to="/blog" className="text-gray-600 hover:text-[#1a4d2e]">Blog</Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="text-[#1a4d2e] truncate max-w-[200px]">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-[300px] md:h-[400px] lg:h-[500px]">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 xl:px-12 py-8 md:py-12">
        <div className="w-full">
          {/* Back Button */}
          <Button 
            variant="ghost" 
            onClick={() => navigate('/blog')}
            className="mb-6 text-gray-600 hover:text-[#1a4d2e]"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Button>

          {/* Article Header */}
          <article className="bg-white rounded-2xl shadow-sm p-6 md:p-10 lg:p-12">
            <span className="inline-block bg-[#1a4d2e] text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
              {post.category}
            </span>
            
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#2d2d2d] mb-6 font-['Manrope']">
              {post.title}
            </h1>

            {/* Author & Meta */}
            <div className="flex flex-wrap items-center justify-between gap-4 md:gap-6 pb-6 mb-6 border-b">
              <div className="flex items-center gap-3">
                <img
                  src={post.authorImage}
                  alt={post.author}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#1a4d2e]/20"
                />
                <div>
                  <p className="font-semibold text-[#2d2d2d]">{post.author}</p>
                  <p className="text-sm text-[#1a4d2e]">{post.authorRole}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 md:gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {post.views?.toLocaleString()} views
                </span>
                <button 
                  onClick={() => setIsBookmarked(!isBookmarked)}
                  className={`flex items-center gap-1 transition-colors ${isBookmarked ? 'text-[#f5a623]' : 'hover:text-[#1a4d2e]'}`}
                >
                  <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* Article Content */}
            <div 
              className="prose prose-lg lg:prose-xl max-w-none
                prose-headings:font-['Manrope'] prose-headings:text-[#2d2d2d]
                prose-h2:text-xl prose-h2:md:text-2xl prose-h2:lg:text-3xl prose-h2:mt-10 prose-h2:mb-5 prose-h2:font-bold
                prose-h3:text-lg prose-h3:md:text-xl prose-h3:mt-8 prose-h3:mb-4 prose-h3:font-semibold prose-h3:text-[#1a4d2e]
                prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-5 prose-p:text-base prose-p:md:text-lg
                prose-p.lead:text-lg prose-p.lead:md:text-xl prose-p.lead:text-gray-600 prose-p.lead:font-medium prose-p.lead:leading-relaxed
                prose-ul:my-5 prose-ul:pl-6 prose-ul:list-disc
                prose-li:text-gray-700 prose-li:text-base prose-li:md:text-lg prose-li:mb-3 prose-li:pl-2
                prose-li:marker:text-[#1a4d2e]
                prose-a:text-[#1a4d2e] prose-a:hover:text-[#f5a623]
                prose-blockquote:border-l-4 prose-blockquote:border-[#1a4d2e] prose-blockquote:bg-[#1a4d2e]/5 prose-blockquote:pl-6 prose-blockquote:py-4 prose-blockquote:pr-4 prose-blockquote:rounded-r-lg prose-blockquote:italic prose-blockquote:text-gray-700 prose-blockquote:text-base prose-blockquote:md:text-lg prose-blockquote:my-8
                prose-strong:text-[#2d2d2d] prose-strong:font-semibold"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Tags */}
            <div className="mt-8 pt-6 border-t">
              <div className="flex flex-wrap items-center gap-2">
                <Tag className="w-4 h-4 text-gray-500" />
                {post.tags?.map((tag) => (
                  <Link 
                    key={tag}
                    to={`/blog?tag=${encodeURIComponent(tag)}`}
                    className="px-3 py-1 bg-gray-100 hover:bg-[#1a4d2e] hover:text-white rounded-full text-sm text-gray-600 transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>

            {/* Share */}
            <div className="mt-6 pt-6 border-t">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <span className="text-gray-600 font-medium">Share this article:</span>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => handleShare('facebook')}
                    className="w-10 h-10 rounded-full bg-[#1877f2] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                    aria-label="Share on Facebook"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </button>
                  <button 
                    onClick={() => handleShare('twitter')}
                    className="w-10 h-10 rounded-full bg-[#1da1f2] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                    aria-label="Share on Twitter"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                  </button>
                  <button 
                    onClick={() => handleShare('linkedin')}
                    className="w-10 h-10 rounded-full bg-[#0077b5] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                    aria-label="Share on LinkedIn"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </button>
                  <button 
                    onClick={handleCopyLink}
                    className="w-10 h-10 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center hover:bg-gray-300 transition-colors"
                    aria-label="Copy link"
                  >
                    {copied ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Author Box */}
            <div className="mt-8 bg-[#1a4d2e]/5 rounded-xl p-6">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <img
                  src={post.authorImage}
                  alt={post.author}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-[#2d2d2d]">{post.author}</h4>
                  <p className="text-sm text-[#1a4d2e] mb-2">{post.authorRole}</p>
                  <p className="text-gray-600 text-sm">{post.authorBio}</p>
                </div>
              </div>
            </div>
          </article>

          {/* Related Posts */}
          <div className="mt-12 lg:mt-16">
            <h2 className="text-2xl lg:text-3xl font-bold text-[#2d2d2d] mb-6 lg:mb-8 font-['Manrope']">
              Related Articles
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {relatedPosts.map((relatedPost) => (
                <Link 
                  key={relatedPost.id}
                  to={`/blog/${relatedPost.id}`}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 bg-[#1a4d2e] text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {relatedPost.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-lg text-[#2d2d2d] group-hover:text-[#1a4d2e] transition-colors line-clamp-2">
                      {relatedPost.title}
                    </h3>
                    <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                      {relatedPost.excerpt}
                    </p>
                    <div className="flex items-center gap-3 mt-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {relatedPost.readTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {relatedPost.views?.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter CTA */}
          <div className="mt-12 lg:mt-16 bg-gradient-to-br from-[#1a4d2e] to-[#143d24] rounded-2xl p-8 lg:p-12 text-center text-white">
            <h3 className="text-xl lg:text-2xl font-bold mb-3 font-['Manrope']">Enjoyed this article?</h3>
            <p className="text-white/80 mb-6 text-base lg:text-lg max-w-2xl mx-auto">Subscribe to get the latest design tips and furniture guides delivered to your inbox.</p>
            <Link 
              to="/blog" 
              className="inline-flex items-center gap-2 bg-white text-[#1a4d2e] px-6 lg:px-8 py-3 lg:py-4 rounded-full font-medium text-base lg:text-lg hover:bg-[#f5a623] hover:text-white transition-colors"
            >
              Explore More Articles
              <ChevronRight className="w-4 h-4 lg:w-5 lg:h-5" />
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BlogPostPage;
