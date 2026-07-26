import React, {type ReactNode} from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import {BRAND_PRIMARY_LIGHTEST} from '@site/src/css/brand';
import styles from './styles.module.css';

export default function PixelBlastCanvas(): ReactNode {
  return (
    <div className={styles.bg} aria-hidden>
      <BrowserOnly fallback={null}>
        {() => {
          // eslint-disable-next-line @typescript-eslint/no-require-imports
          const PixelBlast =
            require('@site/src/components/PixelBlast/PixelBlast').default;
          return (
            <PixelBlast
              variant="square"
              pixelSize={3}
              color={BRAND_PRIMARY_LIGHTEST}
              patternScale={2}
              patternDensity={0.4}
              pixelSizeJitter={0}
              enableRipples
              rippleSpeed={0.4}
              rippleThickness={0.12}
              rippleIntensityScale={1.5}
              liquid={false}
              liquidStrength={0.12}
              liquidRadius={1.2}
              liquidWobbleSpeed={5}
              speed={0.75}
              edgeFade={0.2}
              transparent
            />
          );
        }}
      </BrowserOnly>
    </div>
  );
}
