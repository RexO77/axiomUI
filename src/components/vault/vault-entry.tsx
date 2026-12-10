// design-system: strict

/*
 * One entry's page: a single column of quiet type. The name, one line of
 * who or what it is, and why it is here; then plain lists. Gray values carry
 * the hierarchy: ink for what you can open, secondary for the reasons, muted
 * for labels and meta. No cards in cards, no decoration.
 *
 * - A person: their work (each row its own id, which a Work card opens at),
 *   the books and shows that name them, the rules they inform, their links.
 * - A book: its authors and year, the rules it informs, where to find it.
 * - A channel, podcast or newsletter: where to start, the rules, its links.
 *
 * External links open in a new tab and say so with an arrow; Vault and rule
 * links stay in the tab. A server component: real links, nothing to hydrate.
 */

import Link from "next/link";
import type { ReactNode } from "react";

import { CategoryIcon } from "@/components/ui/category-icon";
import { ArrowUpRight, ChevronRight } from "@/components/ui/icons";
import { railCategoryOf } from "@/data/taxonomy";
import type { VaultBook, VaultEntry, VaultLink, VaultMedia, VaultName, VaultPerson, VaultWork } from "@/data/vault";
import {
  booksBy,
  entryHref,
  entryKindLabel,
  entryShelfId,
  mediaBy,
  nameOf,
  personHref,
  rulesInformedBy,
  workMedium,
  worksOf,
} from "@/lib/vault";
import { routes } from "@/lib/navigation/routes";
import { VaultBack } from "./vault-back";
import { PersonWebsite } from "./person-website";

const accessLabel = (entry: VaultEntry) => (entry.access === "paid" ? "Paid" : entry.access === "free" ? "Free" : null);
const joinMeta = (parts: readonly (string | number | null | undefined)[]) => parts.filter((part) => part !== null && part !== undefined && part !== "").join(" · ");

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="vt-block">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** Names, each a link when the person is curated. */
function Names({ list }: { list: readonly VaultName[] }) {
  return list.map((name, index) => {
    const href = personHref(name);
    const label = nameOf(name);
    return (
      <span key={label}>
        {index > 0 ? ", " : null}
        {href ? <Link href={href}>{label}</Link> : label}
      </span>
    );
  });
}

function External({ href, title, note, meta, id }: { href: string; title: string; note?: string; meta?: string; id?: string }) {
  return (
    <li>
      <a id={id} className="vt-row" href={href} target="_blank" rel="noreferrer">
        <span className="vt-row-title">
          {title}
          <ArrowUpRight aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </span>
        {note ? <span className="vt-row-note">{note}</span> : null}
        {meta ? <span className="vt-row-meta">{meta}</span> : null}
      </a>
    </li>
  );
}

function Internal({ href, title, note, meta }: { href: string; title: string; note?: string; meta?: string }) {
  return (
    <li>
      <Link className="vt-row" href={href}>
        <span className="vt-row-title">
          {title}
          <ChevronRight aria-hidden="true" />
        </span>
        {note ? <span className="vt-row-note">{note}</span> : null}
        {meta ? <span className="vt-row-meta">{meta}</span> : null}
      </Link>
    </li>
  );
}

function WorkRows({ works }: { works: readonly VaultWork[] }) {
  return (
    <ul className="vt-rows">
      {works.map((work) => (
        <External key={work.id} id={work.id} href={work.links[0].href} title={work.title} note={work.why}
          meta={joinMeta([workMedium(work), work.year, accessLabel(work)])} />
      ))}
    </ul>
  );
}

function RuleRows({ entry }: { entry: VaultEntry }) {
  const informed = rulesInformedBy(entry);
  if (!informed.length) return null;
  return (
    <Block title="Rules this informs">
      <ul className="vt-rows">
        {informed.map((rule) => (
          <li key={rule.id}>
            {/* No prefetch: a warm catalog page would preload the catalog's stylesheets, unused here. */}
            <Link className="vt-row vt-rule" href={routes.ruleHref(rule.id)} data-rule={rule.id} prefetch={false}>
              <CategoryIcon categoryId={railCategoryOf(rule)} className="size-4" />
              <span className="vt-row-title">
                {rule.title}
                <ChevronRight aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Block>
  );
}

function Links({ links, title = "Links" }: { links: readonly VaultLink[]; title?: string }) {
  return (
    <Block title={title}>
      <ul className="vt-links">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noreferrer">
              <span>{link.label}</span>
              <ArrowUpRight aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </Block>
  );
}

function Header({ entry, meta }: { entry: VaultEntry; meta: ReactNode }) {
  return (
    <header>
      <h1 className="vt-name" tabIndex={-1} data-entry-title="">{entry.title}</h1>
      <p className="vt-role">{meta}</p>
      <p className="vt-why">{entry.why}</p>
    </header>
  );
}

function PersonPage({ person }: { person: VaultPerson }) {
  const works = worksOf(person);
  const books = booksBy(person.id) as readonly VaultBook[];
  const shows = mediaBy(person.id);
  return (
    <>
      <Header entry={person} meta={person.role} />
      <PersonWebsite person={person} />
      {works.length ? (
        <Block title="Work">
          <WorkRows works={works} />
        </Block>
      ) : null}
      {books.length ? (
        <Block title="Books">
          <ul className="vt-rows">
            {books.map((book) => (
              <Internal key={book.id} href={entryHref(book)} title={book.title} note={book.why} meta={joinMeta(["Book", book.year, accessLabel(book)])} />
            ))}
          </ul>
        </Block>
      ) : null}
      {shows.length ? (
        <Block title="Shows">
          <ul className="vt-rows">
            {shows.map((show) => (
              <Internal key={show.id} href={entryHref(show)} title={show.title} note={show.why} meta={entryKindLabel(show)} />
            ))}
          </ul>
        </Block>
      ) : null}
      <RuleRows entry={person} />
      {person.links.length > 1 && <Links links={person.links.slice(1)} />}
    </>
  );
}

function BookPage({ book }: { book: VaultBook }) {
  const access = accessLabel(book);
  return (
    <>
      <Header entry={book} meta={<><Names list={book.authors} /> · <span className="vt-num">{book.year}</span>{access ? ` · ${access}` : null}</>} />
      <RuleRows entry={book} />
      <Links links={book.links} title="Where to find it" />
    </>
  );
}

function MediaPage({ show }: { show: VaultMedia }) {
  const access = accessLabel(show);
  return (
    <>
      <Header entry={show} meta={<>{entryKindLabel(show)} · <Names list={show.host} />{access ? ` · ${access}` : null}</>} />
      {show.episodes.length ? (
        <Block title="Start with">
          <ul className="vt-rows">
            {show.episodes.map((episode) => (
              <External key={episode.href} href={episode.href} title={episode.label} />
            ))}
          </ul>
        </Block>
      ) : null}
      <RuleRows entry={show} />
      <Links links={show.links} />
    </>
  );
}

export function VaultEntryPage({ entry }: { entry: VaultEntry }) {
  let body: ReactNode = null;
  if (entry.kind === "person") body = <PersonPage person={entry} />;
  else if (entry.kind === "book") body = <BookPage book={entry} />;
  else if (entry.kind === "media") body = <MediaPage show={entry} />;
  return (
    <article className="vt-page" data-kind={entry.kind}>
      <VaultBack shelf={entryShelfId(entry)} />
      {body}
    </article>
  );
}
