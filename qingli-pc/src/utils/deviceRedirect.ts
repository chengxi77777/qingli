import request from '@/utils/request'

let redirectUrl: string | null = null

async function fetchMobileUrl() {
  if (redirectUrl) return redirectUrl
  try {
    const urls: { pc: string; mobile: string } = await request.get('/public/redirect-urls')
    redirectUrl = urls.mobile || null
    return redirectUrl
  } catch {
    return null
  }
}

function tryRedirect() {
  if (window.innerWidth >= 768) return
  fetchMobileUrl().then((url) => {
    if (url) window.location.href = url
  })
}

export function checkDeviceRedirect() {
  tryRedirect()
  window.addEventListener('resize', tryRedirect)
}
