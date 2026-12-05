export default function Button({ href, variant = "primary", children, ...rest }) {
  const cls = `btn btn-${variant}`;
  return href ? <a className={cls} href={href} {...rest}>{children}</a> : <button className={cls} {...rest}>{children}</button>;
}
