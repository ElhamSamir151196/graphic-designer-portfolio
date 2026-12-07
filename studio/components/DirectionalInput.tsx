import type { InputProps } from 'sanity'

/** Wraps a default input so Arabic fields are typed right-to-left. */
export function directionalInput(dir: 'rtl' | 'ltr') {
  return function DirectionalInput(props: InputProps) {
    return <div dir={dir}>{props.renderDefault(props)}</div>
  }
}
