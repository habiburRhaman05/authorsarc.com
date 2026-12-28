'use client'
// Small react-router-dom compatible layer over next/navigation, so the existing pages and components
// keep their Link / NavLink / Navigate / useNavigate / useLocation / useSearchParams calls unchanged.
import { forwardRef, useCallback, useEffect, useMemo } from 'react'
import NextLink from 'next/link'
import { usePathname, useRouter, useSearchParams as useNextSearchParams } from 'next/navigation'

export const Link = forwardRef(function Link({ to, href, replace, state, ...props }, ref) {
  return <NextLink ref={ref} href={to ?? href ?? '#'} replace={replace} {...props} />
})

export const NavLink = forwardRef(function NavLink({ to, end, className, style, children, ...props }, ref) {
  const pathname = usePathname() || '/'
  const target = String(to).split(/[?#]/)[0] || '/'
  const isActive = end || target === '/' ? pathname === target : pathname === target || pathname.startsWith(`${target}/`)
  const cls = typeof className === 'function' ? className({ isActive }) : className
  const st = typeof style === 'function' ? style({ isActive }) : style
  return (
    <NextLink ref={ref} href={to} className={cls} style={st} aria-current={isActive ? 'page' : undefined} {...props}>
      {typeof children === 'function' ? children({ isActive }) : children}
    </NextLink>
  )
})

export function useNavigate() {
  const router = useRouter()
  return useCallback((to, opts = {}) => {
    if (typeof to === 'number') return to < 0 ? router.back() : router.forward()
    return opts.replace ? router.replace(to) : router.push(to)
  }, [router])
}

export function useLocation() {
  const pathname = usePathname() || '/'
  const params = useNextSearchParams()
  const qs = params?.toString() || ''
  return useMemo(() => ({
    pathname,
    search: qs ? `?${qs}` : '',
    hash: typeof window === 'undefined' ? '' : window.location.hash,
    state: null,
  }), [pathname, qs])
}

export function useSearchParams() {
  const params = useNextSearchParams()
  const router = useRouter()
  const pathname = usePathname() || '/'
  const setParams = useCallback((next, opts = {}) => {
    const value = typeof next === 'function' ? next(new URLSearchParams(params?.toString())) : next
    const qs = new URLSearchParams(value).toString()
    const url = pathname + (qs ? `?${qs}` : '')
    return opts.replace ? router.replace(url, { scroll: false }) : router.push(url, { scroll: false })
  }, [params, router, pathname])
  return [params, setParams]
}

export function Navigate({ to, replace }) {
  const router = useRouter()
  useEffect(() => { replace ? router.replace(to) : router.push(to) }, [router, to, replace])
  return null
}
