import type { StructureResolver } from 'sanity/structure'

const singleton = (S: Parameters<StructureResolver>[0], type: string, title: string) =>
  S.listItem()
    .title(title)
    .id(type)
    .child(S.document().schemaType(type).documentId(type).title(title))

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      singleton(S, 'siteSettings', 'Site settings / إعدادات الموقع'),
      singleton(S, 'homePage', 'Home page / الصفحة الرئيسية'),
      S.divider(),
      S.documentTypeListItem('project').title('Projects / الأعمال'),
      S.documentTypeListItem('category').title('Categories / التصنيفات'),
      S.documentTypeListItem('service').title('Services / الخدمات'),
      S.documentTypeListItem('workflowStep').title('Workflow steps / خطوات العمل'),
    ])
