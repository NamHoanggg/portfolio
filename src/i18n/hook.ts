"use client"

import Cookies from "js-cookie"
import { useCurrentLocale } from "next-i18n-router/client"
import { usePathname, useRouter } from "next/navigation"
import { i18n } from "./i18n-config"

export const useLocale = () => {
  const currentLocale = useCurrentLocale(i18n)
  const router = useRouter()
  const currentPathname = usePathname()

  const changeLanguage = (locale: string) => {
    Cookies.set("NEXT_LOCALE", locale, {
      expires: 30,
      path: "/",
    })

    if (currentLocale === i18n.defaultLocale && !i18n.prefixDefault) {
      router.push(`/${locale}${currentPathname}`)
    } else {
      router.push(currentPathname.replace(`/${currentLocale}`, `/${locale}`))
    }

    router.refresh()
  }

  const path = currentLocale !== i18n.defaultLocale ? `/${currentLocale}` : ""

  return { path, changeLanguage, currentLocale }
}
