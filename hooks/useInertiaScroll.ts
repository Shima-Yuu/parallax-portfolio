import { useEffect, useRef } from 'react';

export const useInertiaScroll = () => {
  const velocityRef = useRef(0);
  const lastScrollY = useRef(0);
  const lastTime = useRef(Date.now());
  const isScrolling = useRef(false);
  const animationFrameId = useRef<number | undefined>(undefined);

  useEffect(() => {
    let touchStartY = 0;
    let touchStartTime = 0;

    const handleWheel = (e: WheelEvent) => {
      const currentTime = Date.now();
      const deltaTime = currentTime - lastTime.current;
      
      // マウスホイールの速度を計算
      velocityRef.current = e.deltaY / Math.max(deltaTime, 1);
      lastTime.current = currentTime;
      
      // 慣性スクロールを開始
      if (!isScrolling.current) {
        isScrolling.current = true;
        startInertiaScroll();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
      touchStartTime = Date.now();
      velocityRef.current = 0;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const currentY = e.touches[0].clientY;
      const currentTime = Date.now();
      const deltaY = touchStartY - currentY;
      const deltaTime = currentTime - touchStartTime;
      
      velocityRef.current = deltaY / Math.max(deltaTime, 1);
      touchStartY = currentY;
      touchStartTime = currentTime;
    };

    const handleTouchEnd = () => {
      if (Math.abs(velocityRef.current) > 0.1) {
        isScrolling.current = true;
        startInertiaScroll();
      }
    };

    const startInertiaScroll = () => {
      const animate = () => {
        if (Math.abs(velocityRef.current) < 0.05) {
          isScrolling.current = false;
          return;
        }

        // 慣性を適用（減衰率: 0.92 - よりゆっくり減速）
        velocityRef.current *= 0.92;
        
        // スクロール位置を更新（倍率を上げてより大きく動く）
        window.scrollBy(0, velocityRef.current * 3);

        animationFrameId.current = requestAnimationFrame(animate);
      };

      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      animationFrameId.current = requestAnimationFrame(animate);
    };

    // イベントリスナーを追加（passive: false で preventDefault を許可）
    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);
};
