import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "./questionnaire"

const meta = {
  title: "Components/UI/Questionnaire",
  component: Questionnaire,
  args: {
    className: "max-w-sm",
    onSubmit: (event: React.FormEvent) => event.preventDefault(),
  },
} satisfies Meta<typeof Questionnaire>

export default meta
type Story = StoryObj<typeof meta>

export const SingleChoice: Story = {
  render: (args) => (
    <Questionnaire {...args} defaultItem="team">
      <QuestionnaireProgress />
      <QuestionnaireItem name="team" required>
        <QuestionnaireTitle>How big is your team?</QuestionnaireTitle>
        <QuestionnaireDescription>
          We use this to suggest a starting layout.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="solo">Just me</QuestionnaireChoice>
          <QuestionnaireChoice value="small">2 to 10 people</QuestionnaireChoice>
          <QuestionnaireChoice value="large">More than 10</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
      </QuestionnaireActions>
    </Questionnaire>
  ),
}

export const MultipleChoice: Story = {
  name: "Multiple choice",
  render: (args) => (
    <Questionnaire {...args}>
      <QuestionnaireItem name="use" multiple>
        <QuestionnaireTitle>What will you use it for?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="projects">Tracking projects</QuestionnaireChoice>
          <QuestionnaireChoice value="docs">Writing docs</QuestionnaireChoice>
          <QuestionnaireChoice value="planning">Planning releases</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSkip />
        <QuestionnaireSubmit>Finish</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  ),
}

export const WithDescriptions: Story = {
  name: "Choices with descriptions",
  render: (args) => (
    <Questionnaire {...args}>
      <QuestionnaireItem name="template">
        <QuestionnaireTitle>Pick a starting template</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="blank">
            Blank
            <QuestionnaireChoiceDescription>
              Start from an empty board.
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="sprints">
            Sprints
            <QuestionnaireChoiceDescription>
              Two-week cycles with a backlog.
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
    </Questionnaire>
  ),
}

export const TextAnswerInvalid: Story = {
  name: "Text answer, invalid",
  render: (args) => (
    <Questionnaire {...args}>
      <QuestionnaireItem name="workspace" required>
        <QuestionnaireTitle>Name your workspace</QuestionnaireTitle>
        <QuestionnaireInput
          aria-label="Workspace name"
          aria-invalid
          placeholder="Acme Inc."
        />
        <QuestionnaireError>Give the workspace a name to continue.</QuestionnaireError>
      </QuestionnaireItem>
    </Questionnaire>
  ),
}

export const DisabledChoice: Story = {
  name: "Disabled choice",
  render: (args) => (
    <Questionnaire {...args}>
      <QuestionnaireItem name="plan">
        <QuestionnaireTitle>Choose a plan</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="free">Free</QuestionnaireChoice>
          <QuestionnaireChoice value="enterprise" disabled>
            Enterprise, contact sales
          </QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
    </Questionnaire>
  ),
}
