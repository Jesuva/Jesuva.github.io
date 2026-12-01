import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { articles, profile } from '../data/content';
import { layer } from '../data/layers';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';
import Enter from './Enter';

function ArticleRow({ article, index, active }) {
  const [ref, visible] = useReveal();

  return (
    <a
      ref={ref}
      id={`article-${article.id}`}
      data-article-id={article.id}
      data-enter="wipe-x"
      data-visible={visible ? 'true' : 'false'}
      href={article.url}
      target="_blank"
      rel="noreferrer"
      className={`article-row ${active ? 'article-row--active' : ''}`}
      style={{ '--enter-delay': `${index * 80}ms` }}
    >
      <div className="article-row__rail">
        <div className="article-row__lead">
          <span className="article-row__index">{String(index + 1).padStart(2, '0')}</span>
          <span className="article-row__rule" aria-hidden="true" />
          <span className="tag article-row__tag">{article.tag}</span>
        </div>
        <div className="article-row__meta">
          <span className="article-row__date">{article.date}</span>
          <span className="article-row__sep" aria-hidden="true">
            ·
          </span>
          <span className="article-row__read">{article.readTime}</span>
        </div>
      </div>

      <div className="article-row__main">
        <div className="article-row__body">
          <h3 className="article-row__title">{article.title}</h3>
          <p className="article-row__excerpt">{article.excerpt}</p>
        </div>

        <span className="article-row__arrow" aria-hidden="true">
          <ArrowUpRight size={18} />
        </span>
      </div>
    </a>
  );
}

export default function Writing() {
  const [activeId, setActiveId] = useState(articles[0]?.id);
  const active = articles.find((article) => article.id === activeId) || articles[0];
  const activeIndex = Math.max(
    0,
    articles.findIndex((article) => article.id === active?.id)
  );

  useEffect(() => {
    const items = [...document.querySelectorAll('#writing [data-article-id]')];
    if (items.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.dataset?.articleId) {
          setActiveId(visible[0].target.dataset.articleId);
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.2, 0.45, 0.7] }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="writing" className="section">
      <div className="container">
        <SectionHeading
          eyebrow={layer('writing').eyebrow}
          title="I write when a system teaches me something."
          sub="Notes on AI, observability, and architecture."
        />

        <div className="writing__layout">
          <div className="article-list">
            {articles.map((article, index) => (
              <ArticleRow
                article={article}
                index={index}
                key={article.id}
                active={article.id === activeId}
              />
            ))}

            <a className="article-list__cta" href={profile.medium} target="_blank" rel="noreferrer">
              Read more on Medium <ArrowUpRight size={15} />
            </a>
          </div>

          <Enter as="aside" enter="slide-right" delay={140} className="reading-signal" aria-live="polite">
            <div className="reading-signal__kicker">in view</div>
            <div className="reading-signal__index">
              {String(activeIndex + 1).padStart(2, '0')} / {String(articles.length).padStart(2, '0')}
            </div>
            <h3 className="reading-signal__title">{active.title}</h3>
            <p className="reading-signal__excerpt">{active.excerpt}</p>
            <div className="reading-signal__meta">
              <span className="tag tag--hot">{active.tag}</span>
              <span>{active.date}</span>
              <span>{active.readTime}</span>
            </div>
            <a className="reading-signal__open" href={active.url} target="_blank" rel="noreferrer">
              Open on Medium <ArrowUpRight size={14} />
            </a>
          </Enter>
        </div>
      </div>
    </section>
  );
}
