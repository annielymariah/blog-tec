import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import {HtmlClassNameProvider} from '@docusaurus/theme-common';
import PixelBlastCanvas from './PixelBlastCanvas';
import styles from './styles.module.css';

export {default as PixelBlastCanvas} from './PixelBlastCanvas';
export {default as pixelBlastStyles} from './styles.module.css';

type PixelBlastPageProps = {
  className?: string;
  children: ReactNode;
};

/** Page shell with PixelBlast background. Prefer Root for site-wide canvas. */
export default function PixelBlastPage({
  className,
  children,
}: PixelBlastPageProps): ReactNode {
  return (
    <HtmlClassNameProvider className={clsx(styles.root, className)}>
      <PixelBlastCanvas />
      {children}
    </HtmlClassNameProvider>
  );
}
