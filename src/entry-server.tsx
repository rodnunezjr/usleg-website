import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './App.tsx'

export function render(url: string) {
  return renderToString(
    <StaticRouter location={url} basename={import.meta.env.BASE_URL}>
      <AppRoutes />
    </StaticRouter>,
  )
}
