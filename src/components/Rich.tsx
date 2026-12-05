/** Renders a line of content, showing **double-asterisk** runs in bold. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text
        .split('**')
        .map((part, index) =>
          index % 2 === 1 ? <strong key={`${index}-${part}`}>{part}</strong> : part,
        )}
    </>
  )
}
