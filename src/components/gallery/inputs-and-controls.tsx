import { galleryMessages, galleryStatusMessages } from "@/i18n/gallery-messages"
import { japaneseCalendar } from "@/components/common/calendar-localization"
import { useDemoLocale, useDemoTranslations } from "@/i18n/utils"
import { useState } from "react"
import { Bold, Italic, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import {
  Questionnaire,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { ExampleCard, ExamplePreview } from "./example-card"

const teams = ["design", "engineering", "operations"] as const

export function InputsAndControls() {
  const messages = useDemoTranslations(galleryMessages)
  return (
    <>
      <ExampleCard id="button" name={messages.button}>
        <ExamplePreview name={messages.button}>
          <ButtonExample />
        </ExamplePreview>
        <ExamplePreview id="button-group" name={messages.buttonGroup}>
          <ButtonGroup aria-label={messages.textFormatting}>
            <Toggle variant="outline" aria-label={messages.bold}>
              <Bold />
            </Toggle>
            <Toggle variant="outline" aria-label={messages.italic}>
              <Italic />
            </Toggle>
          </ButtonGroup>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="calendar" name={messages.calendar}>
        <ExamplePreview>
          <CalendarExample />
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="checkbox" name={messages.checkbox}>
        <ExamplePreview>
          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              aria-label={messages.rememberPreferences}
              defaultChecked
            />
            {messages.rememberPreferences}
          </label>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="select" name={messages.select} wide>
        <ExamplePreview id="combobox" name={messages.combobox}>
          <Combobox items={teams.map((team) => messages[team])}>
            <ComboboxInput
              aria-label={messages.findTeamLabel}
              placeholder={messages.findTeamPlaceholder}
            />
            <ComboboxContent>
              <ComboboxEmpty>{messages.noTeamsFound}</ComboboxEmpty>
              <ComboboxList>
                {(team: string) => (
                  <ComboboxItem key={team} value={team}>
                    {team}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </ExamplePreview>
        <ExamplePreview id="native-select" name={messages.nativeSelect}>
          <NativeSelect
            aria-label={messages.projectStatus}
            defaultValue="active"
          >
            <NativeSelectOption value="active">
              {messages.active}
            </NativeSelectOption>
            <NativeSelectOption value="draft">
              {messages.draft}
            </NativeSelectOption>
            <NativeSelectOption value="archived">
              {messages.archived}
            </NativeSelectOption>
          </NativeSelect>
        </ExamplePreview>
        <ExamplePreview name={messages.select}>
          <Select defaultValue="design">
            <SelectTrigger aria-label={messages.team}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="design">{messages.design}</SelectItem>
              <SelectItem value="engineering">
                {messages.engineering}
              </SelectItem>
              <SelectItem value="operations">{messages.operations}</SelectItem>
            </SelectContent>
          </Select>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="field" name={messages.field}>
        <ExamplePreview name={messages.field}>
          <Field>
            <FieldLabel htmlFor="example-email">
              {messages.workEmail}
            </FieldLabel>
            <Input
              id="example-email"
              type="email"
              placeholder="you@example.com"
              aria-describedby="example-email-hint"
            />
            <FieldDescription id="example-email-hint">
              {messages.workEmailHelp}
            </FieldDescription>
          </Field>
        </ExamplePreview>
        <ExamplePreview id="label" name={messages.label}>
          <div className="grid gap-2">
            <Label htmlFor="example-full-name">{messages.fullName}</Label>
            <Input
              id="example-full-name"
              placeholder={messages.alexanderGrahamBell}
            />
          </div>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="input" name={messages.input} wide>
        <ExamplePreview name={messages.input}>
          <Input
            aria-label={messages.projectName}
            placeholder={messages.projectName}
          />
        </ExamplePreview>
        <ExamplePreview id="input-group" name={messages.inputGroup}>
          <InputGroup>
            <InputGroupInput
              aria-label={messages.searchProjectsLabel}
              placeholder={messages.searchProjectsPlaceholder}
              type="search"
            />
            <InputGroupAddon>
              <Search aria-hidden="true" />
            </InputGroupAddon>
          </InputGroup>
        </ExamplePreview>
        <ExamplePreview id="input-otp" name={messages.inputOtp}>
          <InputOTP
            maxLength={6}
            aria-label={messages.verificationCode}
            inputMode="numeric"
          >
            <InputOTPGroup>
              {Array.from({ length: 6 }, (_, index) => (
                <InputOTPSlot key={index} index={index} />
              ))}
            </InputOTPGroup>
          </InputOTP>
        </ExamplePreview>
        <ExamplePreview id="textarea" name={messages.textarea}>
          <Textarea
            aria-label={messages.projectNotes}
            placeholder={messages.notesPlaceholder}
          />
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="questionnaire" name={messages.questionnaire}>
        <ExamplePreview>
          <Questionnaire>
            <QuestionnaireItem name="notification-frequency">
              <QuestionnaireTitle>
                {messages.updateFrequencyQuestion}
              </QuestionnaireTitle>
              <QuestionnaireChoices>
                <QuestionnaireChoice value="daily">
                  {messages.daily}
                </QuestionnaireChoice>
                <QuestionnaireChoice value="weekly">
                  {messages.weekly}
                </QuestionnaireChoice>
              </QuestionnaireChoices>
            </QuestionnaireItem>
          </Questionnaire>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="radio-group" name={messages.radioGroup}>
        <ExamplePreview>
          <RadioGroup
            aria-label={messages.layoutDensity}
            defaultValue="comfortable"
          >
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem
                value="comfortable"
                aria-label={messages.comfortable}
              />
              {messages.comfortable}
            </label>
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem value="compact" aria-label={messages.compact} />
              {messages.compact}
            </label>
          </RadioGroup>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="slider" name={messages.slider}>
        <ExamplePreview>
          <SliderExample />
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="switch" name={messages.switch}>
        <ExamplePreview>
          <label className="flex items-center justify-between gap-3 text-sm">
            {messages.emailUpdates}{" "}
            <Switch aria-label={messages.emailUpdates} defaultChecked />
          </label>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="toggle" name={messages.toggle}>
        <ExamplePreview name={messages.toggle}>
          <Toggle variant="outline" aria-label={messages.bold}>
            <Bold />
          </Toggle>
        </ExamplePreview>
        <ExamplePreview id="toggle-group" name={messages.toggleGroup}>
          <ToggleGroup
            variant="outline"
            multiple
            aria-label={messages.textFormatting}
          >
            <ToggleGroupItem value="bold" aria-label={messages.bold}>
              <Bold />
            </ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label={messages.italic}>
              <Italic />
            </ToggleGroupItem>
          </ToggleGroup>
        </ExamplePreview>
      </ExampleCard>
    </>
  )
}

function CalendarExample() {
  const locale = useDemoLocale()
  const initial = new Date(2026, 4, 18)
  const [date, setDate] = useState<Date | undefined>(initial)
  return (
    <Calendar
      className="mx-auto"
      defaultMonth={initial}
      {...(locale === "ja" ? japaneseCalendar : {})}
      mode="single"
      selected={date}
      onSelect={setDate}
    />
  )
}

function SliderExample() {
  const messages = useDemoTranslations(galleryMessages)
  const [volume, setVolume] = useState(65)
  return (
    <label className="grid gap-3 text-sm">
      <span className="flex justify-between">
        {messages.volume} <span>{volume}%</span>
      </span>
      <Slider
        aria-label={messages.volume}
        value={[volume]}
        onValueChange={(value) =>
          setVolume(typeof value === "number" ? value : value[0])
        }
      />
    </label>
  )
}

function ButtonExample() {
  const locale = useDemoLocale()
  const messages = useDemoTranslations(galleryMessages)
  const [selected, setSelected] = useState("")
  const variants = [
    ["default", messages.primary],
    ["secondary", messages.secondary],
    ["outline", messages.outline],
    ["ghost", messages.ghost],
  ] as const

  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap gap-2">
        {variants.map(([variant, label]) => (
          <Button
            key={variant}
            variant={variant}
            onClick={() => setSelected(label)}
          >
            {label}
          </Button>
        ))}
      </div>
      <p className="text-xs leading-prose text-muted-foreground" role="status">
        {selected
          ? galleryStatusMessages[locale].buttonPressed(selected)
          : messages.buttonExampleInstruction}
      </p>
    </div>
  )
}
