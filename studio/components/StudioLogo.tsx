/** Brand mark shown in the Studio navbar. */
export function StudioLogo() {
  return (
    <span
      style={{
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        fontWeight: 700,
        letterSpacing: '0.08em',
        fontSize: 13,
      }}
    >
      IHEB<span style={{color: '#5eead4'}}>.</span>DEV
    </span>
  )
}
