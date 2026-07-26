import React, {type ReactNode} from 'react';
import {HtmlClassNameProvider} from '@docusaurus/theme-common';
import {
  PixelBlastCanvas,
  pixelBlastStyles,
} from '@site/src/components/PixelBlastPage';

export default function Root({children}: {children: ReactNode}): ReactNode {
  return (
    <HtmlClassNameProvider className={pixelBlastStyles.root}>
      <PixelBlastCanvas />
      {children}
    </HtmlClassNameProvider>
  );
}
