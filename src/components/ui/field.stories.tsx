/**
 * Field stories (docs/guidelines.md#testing).
 *
 * This is shadcn's layout primitive, not the accessible atom in atoms/field. The stories
 * cover the three layouts the docs show: a checkbox group, a choice card whose selected
 * option takes the primary tone, and an invalid field carrying its error. Every control is
 * labelled, so axe checks the accessible names too.
 */

import type { Meta, StoryObj } from "@storybook/react-vite"
import { Checkbox } from "./checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "./field"
import { Input } from "./input"
import { RadioGroup, RadioGroupItem } from "./radio-group"

const meta = {
  title: "Components/Field",
  component: Field,
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

export const CheckboxGroup: Story = {
  render: () => (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend variant="label">Channels</FieldLegend>
      <FieldDescription>Where we reach you about new comments.</FieldDescription>
      <FieldGroup data-slot="checkbox-group">
        <Field orientation="horizontal">
          <Checkbox id="field-email" defaultChecked aria-label="Email" />
          <FieldLabel htmlFor="field-email">Email</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="field-push" aria-label="Push notifications" />
          <FieldLabel htmlFor="field-push">Push notifications</FieldLabel>
        </Field>
      </FieldGroup>
    </FieldSet>
  ),
}

export const ChoiceCard: Story = {
  render: () => (
    <RadioGroup defaultValue="team" aria-label="Plan" className="max-w-sm">
      {[
        { value: "team", title: "Team", description: "Up to 10 members and shared projects." },
        { value: "business", title: "Business", description: "Unlimited members and audit logs." },
      ].map((plan) => (
        <FieldLabel key={plan.value} htmlFor={`plan-${plan.value}`}>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>{plan.title}</FieldTitle>
              <FieldDescription>{plan.description}</FieldDescription>
            </FieldContent>
            <RadioGroupItem value={plan.value} id={`plan-${plan.value}`} aria-label={plan.title} />
          </Field>
        </FieldLabel>
      ))}
    </RadioGroup>
  ),
}

export const Invalid: Story = {
  render: () => (
    <Field data-invalid className="max-w-sm">
      <FieldLabel htmlFor="field-reply">Reply-to address</FieldLabel>
      <Input
        id="field-reply"
        type="email"
        aria-invalid
        aria-describedby="field-reply-error"
        defaultValue="team@example"
      />
      <FieldError id="field-reply-error">Enter a valid email address.</FieldError>
    </Field>
  ),
}
