/* The AI chat icon: a speech bubble whose outline is a route. Idle: the middle dot breathes.
   Thinking: a teal segment runs the outline. Replying: the dots hop in turn. Styles in kraft.css.
   A Rive file (ai-chat.riv) can replace it later with the same three states. */
const BUBBLE = 'M11 8 H37 a7 7 0 0 1 7 7 V27 a7 7 0 0 1 -7 7 H21 L13 41 V34 H11 a7 7 0 0 1 -7 -7 V15 a7 7 0 0 1 7 -7 Z';

export function AiChatIcon({ state = 'idle', size = 24, onDark = false, label, className = '', ...rest }) {
  const small = size <= 20;
  const named = typeof label === 'string' && label.length > 0;
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} data-state={state}
      className={['ed-ai-chat', onDark && 'ed-ai-chat--on-dark', className].filter(Boolean).join(' ')}
      role={named ? 'img' : undefined} aria-label={named ? label : undefined} aria-hidden={named ? undefined : 'true'}
      focusable="false" {...rest}>
      <path className="ed-ai-chat__bubble" strokeWidth={small ? 1.8 : 2.2} d={BUBBLE} />
      <path className="ed-ai-chat__trace" strokeWidth={small ? 4.4 : 3.6} pathLength="100" d={BUBBLE} />
      <circle className="ed-ai-chat__dot" cx="16" cy="21" r="2.8" />
      <circle className="ed-ai-chat__dot ed-ai-chat__dot--accent" cx="24" cy="21" r="2.8" />
      <circle className="ed-ai-chat__dot" cx="32" cy="21" r="2.8" />
    </svg>
  );
}
export default AiChatIcon;
