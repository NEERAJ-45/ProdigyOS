'use client';

import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import type { WhiteboardRecord } from '@/lib/services/whiteboard';
import { exportEraser, parseScene, type CanvasDoc, type Shape } from '@/lib/whiteboard-scene';

type Props = { board: WhiteboardRecord; onChange: (boardId: string, scene: string) => void };

const control = 'rounded-md border bg-background px-3 py-1.5 text-sm hover:bg-muted disabled:opacity-50';
const directions = { left: [-10, 0], right: [10, 0], up: [0, -10], down: [0, 10] } as const;
const dataUrl = (text: string) => `data:text/plain;charset=utf-8,${encodeURIComponent(text)}`;

export default function StudyCanvas({ board, onChange }: Props) {
  const [scene] = useState(() => parseScene(board.scene));
  if (scene.kind === 'editable') return <Editor board={board} initial={scene.doc} onChange={onChange} />;
  const legacy = scene.kind === 'legacy';
  return <section className="space-y-3 p-4">
    <p>{legacy ? 'This board uses the older Excalidraw format.' : 'This board could not be read.'} Your original drawing is unchanged.</p>
    <a className={control} href={dataUrl(scene.raw)} download={`${board.name}.${legacy ? 'excalidraw' : 'txt'}`}>
      {legacy ? 'Download original Excalidraw file' : 'Download raw scene'}
    </a>
  </section>;
}

function Editor({ board, initial, onChange }: Props & { initial: CanvasDoc }) {
  const [doc, setDoc] = useState(initial);
  const [selected, select] = useState<string | null>(null);
  const drag = useRef<{ pointer: number; x: number; y: number; shape: Shape } | null>(null);
  const [preview, setPreview] = useState<Shape | null>(null);
  const shapes = doc.shapes.map(s => preview?.id === s.id ? preview : s);
  const byId = new Map(shapes.map(s => [s.id, s]));
  const shape = selected === null ? undefined : byId.get(selected);
  const download = useMemo(() => dataUrl(exportEraser(board.name, doc)), [board.name, doc]);

  function commit(next: CanvasDoc) {
    setDoc(next);
    onChange(board.boardId, JSON.stringify(next));
  }
  function update(next: Shape) {
    commit({ ...doc, shapes: doc.shapes.map(s => s.id === next.id ? next : s) });
  }
  function add(kind: Shape['kind']) {
    const n = doc.shapes.length;
    const next = { id: crypto.randomUUID(), kind, label: `Topic ${n + 1}`, x: 24 + (n % 4) * 190,
      y: 24 + Math.floor(n / 4) * 100, width: 160, height: 72 };
    commit({ ...doc, shapes: [...doc.shapes, next] });
    select(next.id);
  }
  function remove(id: string) {
    commit({ ...doc, shapes: doc.shapes.filter(s => s.id !== id),
      connections: doc.connections.filter(c => c.id !== id && c.from !== id && c.to !== id) });
    select(null);
  }
  function keys(e: KeyboardEvent<SVGGElement>, id: string) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(id); }
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); remove(id); }
  }
  const targets = shapes.filter(s => shape && s.id !== shape.id && !doc.connections.some(c => c.from === shape.id && c.to === s.id));
  return <section aria-label={`${board.name} study canvas`} className="flex h-full min-h-0 flex-col gap-2 p-2">
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" className={control} onClick={() => add('rectangle')}>Add rectangle</button>
      <button type="button" className={control} onClick={() => add('ellipse')}>Add ellipse</button>
      <button type="button" className={control} disabled={selected === null} onClick={() => selected !== null && remove(selected)}>Delete selection</button>
      <a className={control} download={`${board.name}.eraserdiagram`} href={download}>Export to Eraser</a>
    </div>
    {shape ? <div className="flex flex-wrap items-center gap-2 text-sm">
      <label>Shape label <input className={control} value={shape.label} onChange={e => update({ ...shape, label: e.target.value })} /></label>
      <label>Connect to <select className={control} value="" disabled={!targets.length} onChange={e => commit({ ...doc,
        connections: [...doc.connections, { id: crypto.randomUUID(), from: shape.id, to: e.target.value }] })}>
        <option value="">Choose a shape</option>
        {targets.map(s => <option key={s.id} value={s.id}>{s.label || s.kind}</option>)}
      </select></label>
      {Object.entries(directions).map(([dir, [dx, dy]]) => <button key={dir} type="button" className={control}
        onClick={() => update({ ...shape, x: Math.max(0, shape.x + dx), y: Math.max(0, shape.y + dy) })}>Move {dir}</button>)}
    </div> : <p className="text-sm text-muted-foreground">Add or select a shape to label, move, or connect it.</p>}
    <div className="min-h-48 flex-1 overflow-auto rounded-md border bg-muted/30">
      <svg role="group" aria-label="Drawing" width={Math.max(800, ...shapes.map(s => s.x + s.width + 24))}
        height={Math.max(420, ...shapes.map(s => s.y + s.height + 24))} className="min-h-full min-w-full select-none"
        onClick={e => { if (e.target === e.currentTarget) select(null); }}>
        {doc.connections.map(c => {
          const a = byId.get(c.from), b = byId.get(c.to);
          if (!a || !b) return null;
          const points = { x1: a.x + a.width / 2, y1: a.y + a.height / 2, x2: b.x + b.width / 2, y2: b.y + b.height / 2 };
          return <g key={c.id} role="button" tabIndex={0} aria-label={`Connection: ${a.label} to ${b.label}`} aria-pressed={selected === c.id}
            onClick={() => select(c.id)} onKeyDown={e => keys(e, c.id)}>
            <line {...points} stroke="transparent" strokeWidth={24} />
            <line {...points} stroke="currentColor" strokeWidth={selected === c.id ? 4 : 2} strokeDasharray={selected === c.id ? '8 3' : undefined} />
          </g>;
        })}
        {shapes.map(s => <g key={s.id} transform={`translate(${s.x} ${s.y})`} role="button" tabIndex={0}
          aria-label={`${s.kind}: ${s.label}`} aria-pressed={selected === s.id} className="cursor-grab touch-none active:cursor-grabbing"
          onClick={() => select(s.id)} onKeyDown={e => keys(e, s.id)}
          onPointerDown={e => {
            if (e.button !== 0 || drag.current) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = { pointer: e.pointerId, shape: s, x: e.clientX, y: e.clientY };
            select(s.id);
          }} onPointerMove={e => {
            const d = drag.current;
            if (d?.pointer !== e.pointerId || !d) return;
            setPreview({ ...d.shape, x: Math.max(0, d.shape.x + e.clientX - d.x), y: Math.max(0, d.shape.y + e.clientY - d.y) });
          }} onPointerUp={e => {
            const d = drag.current;
            if (!d || d.pointer !== e.pointerId) return;
            const x = Math.max(0, d.shape.x + e.clientX - d.x), y = Math.max(0, d.shape.y + e.clientY - d.y);
            if (x !== d.shape.x || y !== d.shape.y) update({ ...d.shape, x, y });
            drag.current = null; setPreview(null);
          }} onLostPointerCapture={e => { if (drag.current?.pointer === e.pointerId) { drag.current = null; setPreview(null); } }}>
          <g className="fill-background stroke-current" strokeWidth={selected === s.id ? 3 : 1.5} strokeDasharray={selected === s.id ? '8 3' : undefined}>
            {s.kind === 'rectangle' ? <rect width={s.width} height={s.height} rx={6} /> : <ellipse cx={s.width/2} cy={s.height/2} rx={s.width/2} ry={s.height/2} />}
          </g>
          <svg width={s.width} height={s.height}>
            <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fill="currentColor">{s.label}</text>
          </svg>
        </g>)}
      </svg>
    </div>
  </section>;
}
