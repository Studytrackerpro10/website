import '../styles/globals.css'
import { useEffect } from 'react'
import Head from 'next/head'

export default function MyApp({ Component, pageProps }) {
  useEffect(() => {
    // Basic client-side polyfills or analytics can be added here
  }, [])

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <title>Study Platform</title>
      </Head>
      <Component {...pageProps} />
    </>
  )
}
