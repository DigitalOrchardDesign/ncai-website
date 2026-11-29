import { defineField } from 'sanity'

/**
 * Content review status for the batch review workflow.
 * draft → in-review → needs-fixes → approved → published
 * Access is convention-based (Sanity roles): Content & Localisation edits drafts,
 * Reviewers set approve/needs-fixes, Ciaran publishes.
 */
export const reviewStatusField = defineField({
    name: 'reviewStatus',
    title: 'Review Status',
    type: 'string',
    options: {
        list: [
            { title: 'Draft', value: 'draft' },
            { title: 'In review', value: 'in-review' },
            { title: 'Needs fixes', value: 'needs-fixes' },
            { title: 'Approved', value: 'approved' },
            { title: 'Published', value: 'published' },
        ],
        layout: 'radio',
    },
    initialValue: 'draft',
    description: 'Batch review workflow: draft → in-review → needs-fixes → approved → published.',
})
