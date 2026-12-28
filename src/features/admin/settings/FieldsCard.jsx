import { Section } from '@/components/dashboard/kit'
import { cn } from '@/lib/utils'
import ContentField from '../content/ContentField'

/** Some fields of one section as a card. names: which ones, all of them if left out. columns: two beside each other. */
export default function FieldsCard({ editor, problems, section, names, title, desc, columns }) {
  const { title: ownTitle, note, fields } = editor.page.sections[section]
  return (
    <Section title={title ?? ownTitle} desc={desc ?? (names ? undefined : note)} bodyClass={cn(columns ? 'grid gap-5 sm:grid-cols-2' : 'space-y-5')}>
      {(names ?? Object.keys(fields)).map((name) => (
        <ContentField key={name} field={fields[name]} value={editor.values[section][name]} where={`${section}.${name}`} problems={problems} onChange={(value) => editor.setField(section, name, value)} />
      ))}
    </Section>
  )
}
