import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

import styles from './styles.module.css';

type Props = {
  mobile?: boolean;
};

export default function NavbarSearch({mobile = false}: Props): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const inputRef = useRef<HTMLInputElement>(null);
  const [shortcut, setShortcut] = useState('CTRL K');

  useEffect(() => {
    const isApple = /Mac|iPhone|iPad|iPod/.test(navigator.platform);
    setShortcut(isApple ? '⌘K' : 'CTRL K');

    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const onSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const query = inputRef.current?.value.trim();
      if (!query) {
        return;
      }

      const host = new URL(siteConfig.baseUrl, siteConfig.url).hostname;
      const search = encodeURIComponent(`${query} site:${host}`);
      window.open(
        `https://duckduckgo.com/?q=${search}`,
        '_blank',
        'noopener,noreferrer',
      );
    },
    [siteConfig.baseUrl, siteConfig.url],
  );

  const form = (
    <form
      className={mobile ? styles.searchMobile : styles.search}
      onSubmit={onSubmit}
      role="search">
      <input
        ref={inputRef}
        className={styles.input}
        type="search"
        placeholder="Buscar"
        aria-label="Buscar"
      />
      {!mobile && <kbd className={styles.kbd}>{shortcut}</kbd>}
    </form>
  );

  if (mobile) {
    return <li className="menu__list-item">{form}</li>;
  }

  return <div className={clsx('navbar__item', styles.searchItem)}>{form}</div>;
}
