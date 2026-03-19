import { render, screen } from '@testing-library/react'
import FeatureToggle from './FeatureToggle.jsx'

test('Dark Mode renders when enabled', () => {
  render(<FeatureToggle isEnabled={true} featureName="Dark Mode" />)
  expect(screen.getByText('Dark Mode')).toBeInTheDocument()
})

test('Accessibility Tools renders when enabled', () => {
  render(<FeatureToggle isEnabled={true} featureName="Accessibility Tools" />)
  expect(screen.getByText('Accessibility Tools')).toBeInTheDocument()
})

test('Two-Factor Auth shows the disabled message when disabled', () => {
  render(<FeatureToggle isEnabled={false} featureName="Two-Factor Auth" />)
  expect(screen.getByText('Feature Two-Factor Auth is disabled')).toBeInTheDocument()
})

test('Dark Mode shows the disabled message when isEnabled is set to {0}', () => {
  render(<FeatureToggle isEnabled={0} featureName="Dark Mode" />)
  expect(screen.getByText('Feature Dark Mode is disabled')).toBeInTheDocument()
})

test('Dark Mode shows the disabled message when isEnabled is set to {null}', () => {
  render(<FeatureToggle isEnabled={null} featureName="Dark Mode" />)
  expect(screen.getByText('Feature Dark Mode is disabled')).toBeInTheDocument()
})

test('Dark Mode shows the disabled message when isEnabled is set to {undefined}', () => {
  render(<FeatureToggle isEnabled={undefined} featureName="Dark Mode" />)
  expect(screen.getByText('Feature Dark Mode is disabled')).toBeInTheDocument()
})