// Sesi tiruan di browser, BUKAN pengamanan. Ganti dengan autentikasi dari backend.
const KEY = 'ptaweb.session'

export const isSignedIn = () => sessionStorage.getItem(KEY) !== null
export const signIn = (username) => sessionStorage.setItem(KEY, username)
export const signOut = () => sessionStorage.removeItem(KEY)
