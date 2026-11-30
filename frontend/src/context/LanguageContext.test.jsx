import { beforeEach, describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { LanguageProvider, useLanguage } from './LanguageContext'

function LanguageProbe() {
  const { language, changeLanguage, t } = useLanguage()
  return (
    <div>
      <span data-testid="language">{language}</span>
      <span data-testid="date-label">{t('date')}</span>
      <span data-testid="past-date">{t('datePast')}</span>
      <button type="button" onClick={() => changeLanguage('en')}>EN</button>
      <button type="button" onClick={() => changeLanguage('id')}>ID</button>
    </div>
  )
}

function renderLanguageProbe() {
  return render(
    <LanguageProvider>
      <LanguageProbe />
    </LanguageProvider>,
  )
}

describe('LanguageContext', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('uses Indonesian as the default language', () => {
    renderLanguageProbe()

    expect(screen.getByTestId('language')).toHaveTextContent('id')
    expect(screen.getByTestId('date-label')).toHaveTextContent('Tanggal')
    expect(screen.getByTestId('past-date')).toHaveTextContent('Tanggal tidak boleh di masa lalu.')
  })

  it('switches the dictionary to English when EN is selected', () => {
    renderLanguageProbe()

    fireEvent.click(screen.getAllByRole('button', { name: 'EN' })[0])

    expect(screen.getByTestId('language')).toHaveTextContent('en')
    expect(screen.getByTestId('date-label')).toHaveTextContent('Date')
    expect(screen.getByTestId('past-date')).toHaveTextContent('The date cannot be in the past.')
  })

  it('persists the selected language after the provider is mounted again', () => {
    const first = renderLanguageProbe()
    fireEvent.click(screen.getAllByRole('button', { name: 'EN' })[0])
    first.unmount()

    renderLanguageProbe()

    expect(screen.getByTestId('language')).toHaveTextContent('en')
    expect(screen.getByTestId('date-label')).toHaveTextContent('Date')
  })
})
