import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import Category from '../models/Category';
import Blog from '../models/Blog';
import connectDB from '../config/database';

const seedData = async () => {
  try {
    await connectDB();
    
    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Blog.deleteMany({});

    console.log('Cleared existing data');

    // Create admin user
    const adminUser = new User({
      username: 'admin',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin'
    });
    await adminUser.save();
    console.log('Created admin user');

    // Create categories
    const categories = [
      {
        name: 'Ancient History',
        slug: 'ancient-history',
        description: 'Explore civilizations from antiquity including Egypt, Greece, Rome, and Mesopotamia'
      },
      {
        name: 'Medieval Era',
        slug: 'medieval-era',
        description: 'Discover the Middle Ages, feudalism, crusades, and medieval societies'
      },
      {
        name: 'Modern History',
        slug: 'modern-history',
        description: 'Learn about events from the Renaissance to the present day'
      },
      {
        name: 'Independence Movements',
        slug: 'independence-movements',
        description: 'Stories of nations fighting for freedom and self-determination'
      }
    ];

    const createdCategories = await Category.insertMany(categories);
    console.log('Created categories');

    // Create sample blogs
    const blogs = [
      {
        title: 'The Rise and Fall of the Roman Empire',
        slug: 'rise-fall-roman-empire',
        content: `<p>The Roman Empire stands as one of history's most influential civilizations, spanning over a millennium and leaving an indelible mark on law, governance, architecture, and culture.</p>

<h2>The Rise of Rome</h2>
<p>Rome began as a small city-state in central Italy around 753 BCE. Through strategic alliances, military prowess, and political innovation, Rome gradually expanded its influence throughout the Mediterranean.</p>

<h2>The Imperial Period</h2>
<p>Under Augustus Caesar, Rome transformed from a republic into an empire. The Pax Romana brought unprecedented peace and prosperity to the Mediterranean world for nearly 200 years.</p>

<h2>Decline and Fall</h2>
<p>Various factors contributed to Rome's decline: economic troubles, military pressures from barbarian tribes, political instability, and the division of the empire into Eastern and Western halves.</p>

<p>The Western Roman Empire officially fell in 476 CE when the last emperor was deposed, while the Eastern Empire (Byzantine Empire) continued for another thousand years.</p>`,
        excerpt: 'Explore the fascinating journey of Rome from a small city-state to a vast empire that shaped Western civilization.',
        category: createdCategories[0]._id,
        tags: ['Rome', 'Empire', 'Ancient', 'Caesar'],
        status: 'published',
        author: adminUser._id,
        publishedAt: new Date('2024-01-15')
      },
      {
        title: 'The Great Pyramids of Giza: Engineering Marvels of Ancient Egypt',
        slug: 'great-pyramids-giza-engineering-marvels',
        content: `<p>The Great Pyramids of Giza represent one of humanity's greatest architectural achievements, standing as testaments to ancient Egyptian engineering and organizational capabilities.</p>

<h2>Construction and Design</h2>
<p>Built during the Fourth Dynasty of the Old Kingdom (c. 2580-2510 BCE), these pyramids were constructed as eternal resting places for pharaohs. The Great Pyramid of Khufu originally stood at 146.5 meters tall.</p>

<h2>Engineering Techniques</h2>
<p>The precision of the pyramids' construction continues to amaze modern engineers. The base of the Great Pyramid is level to within just 2.1 centimeters, and the sides are aligned to the cardinal directions with remarkable accuracy.</p>

<h2>Cultural Significance</h2>
<p>Beyond their architectural importance, the pyramids reflect the ancient Egyptians' beliefs about the afterlife and the divine nature of pharaonic rule.</p>`,
        excerpt: 'Discover the incredible engineering and cultural significance of the Great Pyramids of Giza, one of the Seven Wonders of the Ancient World.',
        category: createdCategories[0]._id,
        tags: ['Egypt', 'Pyramids', 'Engineering', 'Pharaohs'],
        status: 'published',
        author: adminUser._id,
        publishedAt: new Date('2024-01-20')
      },
      {
        title: 'The Black Death: How a Pandemic Changed Medieval Europe',
        slug: 'black-death-pandemic-medieval-europe',
        content: `<p>The Black Death, which swept through Europe between 1347 and 1351, was one of the most devastating pandemics in human history, fundamentally altering medieval society.</p>

<h2>The Spread of Disease</h2>
<p>Originating in Asia, the plague traveled along trade routes, reaching Europe through merchant ships. The disease spread rapidly through densely populated medieval cities.</p>

<h2>Social and Economic Impact</h2>
<p>The pandemic killed an estimated 30-60% of Europe's population, leading to severe labor shortages and social upheaval. The feudal system began to weaken as surviving peasants demanded better conditions.</p>

<h2>Cultural and Religious Effects</h2>
<p>The Black Death profoundly impacted medieval art, literature, and religious practices. Many questioned traditional religious explanations and sought new forms of spiritual expression.</p>

<h2>Long-term Consequences</h2>
<p>The demographic catastrophe ultimately contributed to the end of the Middle Ages and the beginning of the Renaissance, as Europe rebuilt with new social and economic structures.</p>`,
        excerpt: 'Learn how the Black Death pandemic of the 14th century transformed medieval European society and paved the way for the Renaissance.',
        category: createdCategories[1]._id,
        tags: ['Medieval', 'Pandemic', 'Europe', 'Social Change'],
        status: 'published',
        author: adminUser._id,
        publishedAt: new Date('2024-02-01')
      },
      {
        title: 'The Industrial Revolution: Transforming the Modern World',
        slug: 'industrial-revolution-transforming-modern-world',
        content: `<p>The Industrial Revolution, beginning in late 18th-century Britain, fundamentally transformed human society through mechanization, urbanization, and technological innovation.</p>

<h2>Technological Innovations</h2>
<p>Key inventions like the steam engine, spinning jenny, and power loom revolutionized manufacturing and transportation. These technologies enabled mass production and efficient distribution of goods.</p>

<h2>Social Changes</h2>
<p>The shift from agricultural to industrial economies led to rapid urbanization. New social classes emerged: industrial capitalists and urban workers, creating new forms of social organization and conflict.</p>

<h2>Global Impact</h2>
<p>The Industrial Revolution spread from Britain to continental Europe, North America, and eventually worldwide, creating the foundation for modern industrial society.</p>

<h2>Environmental Consequences</h2>
<p>Industrial growth came with environmental costs: air and water pollution, resource depletion, and the beginning of human-caused climate change.</p>`,
        excerpt: 'Explore how the Industrial Revolution transformed society, economy, and technology, laying the foundation for the modern world.',
        category: createdCategories[2]._id,
        tags: ['Industrial Revolution', 'Technology', 'Society', 'Economy'],
        status: 'published',
        author: adminUser._id,
        publishedAt: new Date('2024-02-10')
      },
      {
        title: 'The American Revolution: Birth of a Nation',
        slug: 'american-revolution-birth-nation',
        content: `<p>The American Revolution (1775-1783) marked the birth of the United States and established principles of democracy and individual rights that would influence movements worldwide.</p>

<h2>Causes of Revolution</h2>
<p>Growing tensions between Britain and its American colonies over taxation without representation, trade restrictions, and British military presence led to armed conflict.</p>

<h2>Key Events and Battles</h2>
<p>From the Boston Tea Party to the Declaration of Independence, from Valley Forge to Yorktown, the revolution was marked by pivotal moments that shaped American identity.</p>

<h2>International Dimensions</h2>
<p>The conflict became a global war involving France, Spain, and other European powers, ultimately securing American independence through international support.</p>

<h2>Legacy and Impact</h2>
<p>The American Revolution inspired democratic movements worldwide and established principles of constitutional government that continue to influence political thought today.</p>`,
        excerpt: 'Discover the events, ideas, and people that led to American independence and the creation of a new form of democratic government.',
        category: createdCategories[3]._id,
        tags: ['American Revolution', 'Independence', 'Democracy', 'Constitution'],
        status: 'published',
        author: adminUser._id,
        publishedAt: new Date('2024-02-15')
      },
      {
        title: 'The Renaissance: Rebirth of Art and Learning',
        slug: 'renaissance-rebirth-art-learning',
        content: `<p>The Renaissance, spanning roughly from the 14th to 17th centuries, marked a period of renewed interest in classical learning, artistic innovation, and scientific discovery.</p>

<h2>Humanism and Learning</h2>
<p>Renaissance humanism emphasized the value of human achievement and potential. Scholars rediscovered classical Greek and Roman texts, leading to new approaches to education and knowledge.</p>

<h2>Artistic Revolution</h2>
<p>Artists like Leonardo da Vinci, Michelangelo, and Raphael developed new techniques in painting and sculpture, creating works that continue to inspire and amaze.</p>

<h2>Scientific Advancement</h2>
<p>The period saw groundbreaking discoveries in astronomy, anatomy, and physics. Figures like Galileo and Copernicus challenged traditional views of the universe.</p>

<h2>Cultural Impact</h2>
<p>The Renaissance spread from Italy throughout Europe, influencing literature, philosophy, politics, and religion, ultimately laying the groundwork for the modern world.</p>`,
        excerpt: 'Explore the Renaissance period that brought revolutionary changes in art, science, and human thought, marking the transition from medieval to modern times.',
        category: createdCategories[2]._id,
        tags: ['Renaissance', 'Art', 'Science', 'Humanism'],
        status: 'draft',
        author: adminUser._id
      }
    ];

    await Blog.insertMany(blogs);
    console.log('Created sample blogs');

    console.log('Seed data created successfully!');
    console.log('\nAdmin credentials:');
    console.log('Email: admin@example.com');
    console.log('Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
