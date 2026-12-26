import EpisodePreviewCard from '../components/EpisodePreviewCard'
import { useTranslation } from 'react-i18next'
import EpisodeOverview from '../components/EpisodeOverview'
import appIcon from '../../src-tauri/icons/icon.png'
import { useQueue, useSubscriptions } from '../ContextProviders'
import { useSettings } from '../engines/Settings'
import * as icons from '../Icons'

function HomePage() {
  const queue = useQueue()
  const { latestEpisodes } = useSubscriptions()
  const { t } = useTranslation()
  const [
    {
      ui: { newsLayout },
    },
    updateSettings,
  ] = useSettings()

  const isNewsGrid = newsLayout === 'grid'
  const toggleLayoutLabel = t(isNewsGrid ? 'show_as_row' : 'show_as_grid')

  return (
    <div className="mt-1 flex h-fit w-full flex-col gap-3 p-2">
      {queue.queue.length > 0 && (
        <div>
          <h1 className="mb-1 uppercase">{t('queue')}</h1>
          <EpisodeOverview>
            {queue.queue.map((episode) => (
              <EpisodePreviewCard key={episode.id} episode={episode} />
            ))}
          </EpisodeOverview>
        </div>
      )}

      {latestEpisodes.length > 0 && (
        <div>
          <div className="mb-1 flex items-center gap-1">
            <h1 className="uppercase">{t('news')}</h1>
            <button
              className={`hover:text-accent-5 w-5 transition-transform duration-200 ${isNewsGrid ? '' : '-rotate-90'}`}
              title={toggleLayoutLabel}
              aria-label={toggleLayoutLabel}
              onClick={() => updateSettings({ ui: { newsLayout: isNewsGrid ? 'row' : 'grid' } })}
            >
              {icons.downArrow}
            </button>
          </div>
          <EpisodeOverview wrap={isNewsGrid}>
            {latestEpisodes.map((episode) => (
              <EpisodePreviewCard key={episode.id} episode={episode} />
            ))}
          </EpisodeOverview>
        </div>
      )}

      {
        // welcome message
        queue.queue.length === 0 && latestEpisodes.length === 0 && (
          <div className="flex flex-col items-center gap-4 p-2 px-4">
            <img className="w-36" alt="" src={appIcon} />
            <h1 className="text-center text-lg text-primary-3">{t('welcome_message')}</h1>
          </div>
        )
      }
    </div>
  )
}

export default HomePage
