import { Diff } from 'luntra-ui/diff'

const steps = (minutes: number) =>
  [
    'Check that nobody else is releasing.',
    'Merge the pull request.',
    'Wait for the tests.',
    'Tell the support team.',
    'Start the release.',
    `Watch the error chart for ${minutes} minutes.`,
    'Open the home page and sign in.',
    'Place a test order.',
    'Cancel the test order.',
    'Close the release ticket.',
    'Write down what went wrong.',
    'Thank everyone.',
  ].join('\n')

const DiffVersionsExample = () => (
  <Diff
    title="How we release"
    before={steps(10)}
    after={steps(30)}
    context={1}
    showViews={false}
    labels={{ before: 'Version 3, Emma', after: 'Version 4, Noah' }}
  />
)

export default DiffVersionsExample
