import type { PrismaClient } from '@prisma/client';

let ready = false;

export async function ensureBlogInfra(prisma: PrismaClient) {
  if (ready) return;

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      slug VARCHAR(255) NOT NULL UNIQUE,
      excerpt TEXT NULL,
      content_md MEDIUMTEXT NOT NULL,
      content_html MEDIUMTEXT NULL,
      hero_image VARCHAR(1024) NULL,
      status ENUM('draft','published') NOT NULL DEFAULT 'draft',
      author_name VARCHAR(120) NULL,
      seo_title VARCHAR(255) NULL,
      seo_description VARCHAR(320) NULL,
      published_at DATETIME NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_blog_posts_status_published (status, published_at),
      INDEX idx_blog_posts_slug (slug)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS blog_categories (
      id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(120) NOT NULL UNIQUE,
      name VARCHAR(120) NOT NULL,
      description TEXT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS blog_post_categories (
      post_id BIGINT NOT NULL,
      category_id BIGINT NOT NULL,
      PRIMARY KEY (post_id, category_id),
      CONSTRAINT fk_bpc_post FOREIGN KEY (post_id) REFERENCES blog_posts(id) ON DELETE CASCADE,
      CONSTRAINT fk_bpc_category FOREIGN KEY (category_id) REFERENCES blog_categories(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS blog_tags (
      id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(120) NOT NULL UNIQUE,
      name VARCHAR(120) NOT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS blog_post_tags (
      post_id BIGINT NOT NULL,
      tag_id BIGINT NOT NULL,
      PRIMARY KEY (post_id, tag_id),
      CONSTRAINT fk_bpt_post FOREIGN KEY (post_id) REFERENCES blog_posts(id) ON DELETE CASCADE,
      CONSTRAINT fk_bpt_tag FOREIGN KEY (tag_id) REFERENCES blog_tags(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS media_assets (
      id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      storage_type ENUM('url','local') NOT NULL DEFAULT 'url',
      file_path VARCHAR(1024) NULL,
      public_url VARCHAR(1024) NULL,
      mime_type VARCHAR(120) NULL,
      width INT NULL,
      height INT NULL,
      alt_text VARCHAR(255) NULL,
      credit_text VARCHAR(255) NULL,
      source_url VARCHAR(1024) NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_media_storage (storage_type),
      INDEX idx_media_url (public_url(255))
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS blog_post_media (
      post_id BIGINT NOT NULL,
      media_id BIGINT NOT NULL,
      role ENUM('hero','inline','gallery') NOT NULL DEFAULT 'inline',
      sort_order INT NOT NULL DEFAULT 0,
      PRIMARY KEY (post_id, media_id, role),
      CONSTRAINT fk_bpm_post FOREIGN KEY (post_id) REFERENCES blog_posts(id) ON DELETE CASCADE,
      CONSTRAINT fk_bpm_media FOREIGN KEY (media_id) REFERENCES media_assets(id) ON DELETE CASCADE,
      INDEX idx_bpm_post_role (post_id, role)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS station_media (
      station_id INT NOT NULL,
      media_id BIGINT NOT NULL,
      role ENUM('hero','gallery','streetview','logo') NOT NULL DEFAULT 'gallery',
      sort_order INT NOT NULL DEFAULT 0,
      PRIMARY KEY (station_id, media_id, role),
      CONSTRAINT fk_sm_station FOREIGN KEY (station_id) REFERENCES ev_stations(id) ON DELETE CASCADE,
      CONSTRAINT fk_sm_media FOREIGN KEY (media_id) REFERENCES media_assets(id) ON DELETE CASCADE,
      INDEX idx_sm_station_role (station_id, role)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  const countRows = (await prisma.$queryRawUnsafe(`SELECT COUNT(*) AS total FROM blog_posts`)) as Array<{ total: number }>;
  const total = Number(countRows[0]?.total ?? 0);

  const baseCategories = [
    ['charging', 'Charging'],
    ['policy', 'Policy & Legislation'],
    ['market', 'Market Trends'],
    ['buying-guides', 'Buying Guides'],
    ['deals', 'Deals & Incentives']
  ] as const;

  for (const [slug, name] of baseCategories) {
    await prisma.$executeRawUnsafe(
      `INSERT INTO blog_categories (slug, name) VALUES (?, ?) ON DUPLICATE KEY UPDATE name=VALUES(name)`,
      slug,
      name
    );
  }

  if (total === 0) {
    const posts = [
      {
        title: 'Home EV Charging 101: Level 1 vs Level 2 in California',
        slug: 'home-ev-charging-level-1-vs-level-2-california',
        excerpt: 'A practical guide to choosing Level 1 or Level 2 home charging based on commute, utility rates, and installation costs.',
        content: `# Home EV Charging 101\n\nFor most drivers, home charging is the cheapest and most convenient way to own an EV.\n\n## Level 1\n- Uses standard 120V outlet\n- Best for low daily mileage\n\n## Level 2\n- Uses 240V circuit\n- Much faster recharge\n- Better for daily commuters\n\n## California tip\nCheck local utility rebates and time-of-use rates before installing equipment.`,
        hero: 'https://images.unsplash.com/photo-1593941707882-a56bbc8df4dd?auto=format&fit=crop&w=1600&q=80'
      },
      {
        title: 'NACS, CCS, J1772, CHAdeMO: Which EV Connector Do You Need?',
        slug: 'ev-connectors-nacs-ccs-j1772-chademo-explained',
        excerpt: 'Understand connector compatibility so you can filter stations correctly and avoid charging surprises on the road.',
        content: `# EV Connectors Explained\n\nConnector type determines where you can charge.\n\n- **NACS**: increasingly common in North America\n- **CCS**: broad fast-charging support\n- **J1772**: common for AC charging\n- **CHAdeMO**: legacy but still present at many sites\n\nAlways verify both connector type and power level before arrival.`,
        hero: 'https://images.unsplash.com/photo-1620891549027-942fdc95d3f5?auto=format&fit=crop&w=1600&q=80'
      },
      {
        title: 'Fast Charging Etiquette and Battery Health: What Actually Matters',
        slug: 'fast-charging-etiquette-and-battery-health',
        excerpt: 'A no-hype guide to charging behavior that helps drivers and keeps stations available for everyone.',
        content: `# Fast Charging Etiquette\n\nFast chargers are shared infrastructure.\n\n## Best practices\n1. Move when charging is complete\n2. Avoid blocking stalls\n3. Use nearby alternatives when stations are busy\n\n## Battery health\nFast charging is useful. For long-term battery health, combine DC fast with regular overnight AC charging when possible.`,
        hero: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1600&q=80'
      },
      {
        title: 'California EV Incentives and Policy Watch (2026)',
        slug: 'california-ev-incentives-and-policy-watch-2026',
        excerpt: 'A concise roundup of incentives, utility programs, and policy updates EV shoppers should monitor this year.',
        content: `# California EV Incentives (2026)\n\nIncentive programs change often.\n\n- Check state-level rebate status\n- Review utility-specific EV charging plans\n- Track local city/county grant opportunities\n\nBefore purchase, validate current eligibility windows and budget caps.`,
        hero: 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=80'
      },
      {
        title: 'New EV Releases to Watch This Quarter',
        slug: 'new-ev-releases-to-watch-this-quarter',
        excerpt: 'A quick look at notable EV launches and what they mean for charging compatibility and road-trip planning.',
        content: `# New EV Releases\n\nWhen evaluating a new EV, check:\n\n- Native connector type\n- Peak DC charging curve\n- Access to major charging networks\n\nVehicle launch news is exciting, but charging fit matters just as much as range.`,
        hero: 'https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1600&q=80'
      }
    ];

    for (const p of posts) {
      await prisma.$executeRawUnsafe(
        `INSERT INTO blog_posts (title, slug, excerpt, content_md, hero_image, status, author_name, seo_title, seo_description, published_at)
         VALUES (?, ?, ?, ?, ?, 'published', 'calcharge Editorial', ?, ?, NOW())`,
        p.title,
        p.slug,
        p.excerpt,
        p.content,
        p.hero,
        p.title,
        p.excerpt
      );
    }
  }

  ready = true;
}
