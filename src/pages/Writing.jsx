import React from 'react'

const Writing = () => {
  return (
    <article className="page">
      <p className="kicker">Hebesha</p>
      <h1>Writing and ideas, kept apart from the case studies.</h1>
      <div className="prose">
        <p>
          Hebesha is the place for thinking in public: technology, engineering, business,
          and the distance between a tool and a useful system. It is not another project
          write-up. The case studies stay on the work pages, where a claim can be checked
          against a repository.
        </p>
        <p>
          The publishing software behind that idea is Habesha, a bilingual English and
          Amharic platform. The repository has a feed, an editor, author profiles,
          subscribe and search routes, and a Supabase schema. The posts checked into the
          repo are fixtures, including a sample author who is not me. They are not essays
          on this site.
        </p>
        <p>
          No essay is published here yet. When a piece is ready, it will be linked from
          this page under my name, separate from the engineering record.
        </p>
        <p className="row-links">
          <a href="https://github.com/mahelet-kassa/Habesha-Substack" target="_blank" rel="noopener noreferrer">
            Habesha source
          </a>
          <a href="https://mahelet-kassa.github.io/Habesha-Substack/" target="_blank" rel="noopener noreferrer">
            Habesha pages
          </a>
        </p>
      </div>
    </article>
  )
}

export default Writing
