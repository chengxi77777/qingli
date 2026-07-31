import request from '@/utils/request'

let redirectUrl: string | null = null

async function fetchPcUrl() {
  if (redirectUrl) return redirectUrl
  try {
    const urls: { pc: string; mobile: string } = await request.get('/public/redirect-urls')
    redirectUrl = urls.pc || null
    return redirectUrl
  } catch {
    return null
  }
}

function tryRedirect() {
  if (window.innerWidth < 768) return
  fetchPcUrl().then((url) => {
    if (url) window.location.href = url
  })
}

export function checkDeviceRedirect() {
  tryRedirect()
  window.addEventListener('resize', tryRedirect)
}
