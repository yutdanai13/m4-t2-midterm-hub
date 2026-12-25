import React, { useEffect, useRef, useState } from 'react';
import { Home, Bookmark, RotateCcw, Droplets } from 'lucide-react';

const PAD = 6;
const COUNT = 4;

export default function IosTabBar({
  activeIndex,
  bookmarksCount,
  mistakesCount,
  glassLevel,
  hidden = false,
  onSelectIndex,
}) {
  const navRef = useRef(null);
  const lensRef = useRef(null);
  const holdTimerRef = useRef(null);
  const rafRef = useRef(null);
  const dragRef = useRef({
    active: false,
    inflated: false,
    pointerId: null,
    startX: 0,
    lastX: 0,
    hasMoved: false,
    rect: null,
    hoverIdx: activeIndex,
  });

  const [isPressed, setIsPressed] = useState(false);
  const [hoverIdx, setHoverIdx] = useState(activeIndex);

  const tabs = [
    { key: 'hub', label: 'หน้าวิชา', Icon: Home, fillable: true },
    { key: 'bookmarks', label: `โพย (${bookmarksCount})`, Icon: Bookmark, fillable: true },
    { key: 'mistakes', label: `ซ่อม (${mistakesCount})`, Icon: RotateCcw, fillable: false },
    { key: 'glass', label: `ใส ${glassLevel}%`, Icon: Droplets, fillable: true },
  ];

  // Sync resting lens position smoothly whenever activeIndex changes outside drag
  useEffect(() => {
    if (dragRef.current.active || !lensRef.current) return;
    lensRef.current.style.transition =
      'transform 0.42s cubic-bezier(0.32, 1.36, 0.56, 1), box-shadow 0.25s ease';
    lensRef.current.style.transform = `translate3d(${activeIndex * 100}%, 0, 0) scale(1, 1)`;
  }, [activeIndex]);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const getIndexFromX = (clientX, rect) => {
    const innerW = rect.width - PAD * 2;
    const relX = Math.max(0, Math.min(innerW - 0.01, clientX - rect.left - PAD));
    return Math.min(COUNT - 1, Math.max(0, Math.floor((relX / innerW) * COUNT)));
  };

  const getLensX = (clientX, rect) => {
    const innerW = rect.width - PAD * 2;
    const slotW = innerW / COUNT;
    const rawLeft = clientX - rect.left - PAD - slotW / 2;
    return Math.max(-6, Math.min(innerW - slotW + 6, rawLeft));
  };

  const applyDragTransform = (xPx, stretch = 1) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!lensRef.current) return;
      lensRef.current.style.transition = 'transform 0.05s linear';
      lensRef.current.style.transform = `translate3d(${xPx.toFixed(1)}px, 0, 0) scale(${(
        1.14 * stretch
      ).toFixed(3)}, 1.22)`;
    });
  };

  const inflateNow = (clientX, rect) => {
    const st = dragRef.current;
    if (st.inflated) return;
    st.inflated = true;
    setIsPressed(true);
    applyDragTransform(getLensX(clientX, rect), 1);
    if (navigator.vibrate) navigator.vibrate(10);
  };

  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    const nav = navRef.current;
    if (!nav) return;

    const rect = nav.getBoundingClientRect();
    const idx = getIndexFromX(e.clientX, rect);

    try {
      nav.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    dragRef.current = {
      active: true,
      inflated: false,
      pointerId: e.pointerId,
      startX: e.clientX,
      lastX: e.clientX,
      hasMoved: false,
      rect,
      hoverIdx: idx,
    };
    setHoverIdx(idx);

    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    holdTimerRef.current = setTimeout(() => {
      if (dragRef.current.active) {
        inflateNow(dragRef.current.lastX, dragRef.current.rect);
      }
    }, 90);
  };

  const handlePointerMove = (e) => {
    const st = dragRef.current;
    if (!st.active || !st.rect) return;

    const dxFromStart = Math.abs(e.clientX - st.startX);
    if (dxFromStart > 5 && !st.hasMoved) {
      st.hasMoved = true;
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
      inflateNow(e.clientX, st.rect);
    }

    if (st.inflated) {
      const velocity = Math.abs(e.clientX - st.lastX);
      st.lastX = e.clientX;
      const stretch = Math.min(1.14, 1 + velocity * 0.007);
      applyDragTransform(getLensX(e.clientX, st.rect), stretch);

      const nextIdx = getIndexFromX(e.clientX, st.rect);
      if (nextIdx !== st.hoverIdx) {
        st.hoverIdx = nextIdx;
        setHoverIdx(nextIdx);
        if (navigator.vibrate) navigator.vibrate(8);
      }
    }
  };

  const finishInteraction = (e) => {
    const st = dragRef.current;
    if (!st.active) return;
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const finalIdx =
      st.rect && e?.clientX !== undefined ? getIndexFromX(e.clientX, st.rect) : st.hoverIdx;

    if (navRef.current && st.pointerId !== null) {
      try {
        navRef.current.releasePointerCapture(st.pointerId);
      } catch {
        // ignore
      }
    }

    st.active = false;
    st.inflated = false;
    setIsPressed(false);

    // Snap lens smoothly to target slot
    if (lensRef.current) {
      lensRef.current.style.transition =
        'transform 0.42s cubic-bezier(0.32, 1.36, 0.56, 1), box-shadow 0.25s ease';
      lensRef.current.style.transform = `translate3d(${finalIdx * 100}%, 0, 0) scale(1, 1)`;
    }

    onSelectIndex(finalIdx);
  };

  const displayIndex = isPressed ? hoverIdx : activeIndex;

  return (
    <nav
      ref={navRef}
      className={`bottom-nav ios-tab-bar no-print ${isPressed ? 'is-scrubbing' : ''} ${
        hidden ? 'is-hidden' : ''
      }`}
      aria-label="เมนูหลัก"
      aria-hidden={hidden || undefined}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishInteraction}
      onPointerCancel={finishInteraction}
    >
      <div
        ref={lensRef}
        className={`ios-tab-lens ${isPressed ? 'inflated' : ''}`}
        style={{
          width: `calc((100% - ${PAD * 2}px) / ${COUNT})`,
          transform: `translate3d(${activeIndex * 100}%, 0, 0) scale(1, 1)`,
        }}
        aria-hidden="true"
      />

      {tabs.map((tab, idx) => {
        const isCurrent = displayIndex === idx;
        const IconComp = tab.Icon;
        return (
          <button
            key={tab.key}
            type="button"
            className={`ios-tab-item ${isCurrent ? 'active' : ''} ${
              isPressed && isCurrent ? 'scrub-hover' : ''
            }`}
            aria-current={activeIndex === idx ? 'page' : undefined}
            onClick={(e) => {
              if (e.detail === 0) onSelectIndex(idx);
            }}
          >
            <IconComp
              size={20}
              strokeWidth={isCurrent ? 2.3 : 1.9}
              fill={isCurrent && tab.fillable ? 'currentColor' : 'none'}
              className="ios-tab-icon"
            />
            <span className="ios-tab-label">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
