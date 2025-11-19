import { NextRequest } from 'next/server';
import { pdf, Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { cv } from '@/data/cv';

export const runtime = 'nodejs';

const styles = StyleSheet.create({
  page: { padding: 36, fontSize: 11, fontFamily: 'Helvetica', color: '#111' },
  header: { marginBottom: 10 },
  name: { fontSize: 20, marginBottom: 2, fontFamily: 'Helvetica-Bold' },
  contact: { fontSize: 10, color: '#444' },
  sectionTitle: { marginTop: 10, marginBottom: 6, fontSize: 12, fontFamily: 'Helvetica-Bold', borderBottom: '1px solid #000' },
  row: { display: 'flex', flexDirection: 'row', justifyContent: 'space-between' },
  muted: { color: '#555' },
  bullet: { marginBottom: 3 },
  chipWrap: { display: 'flex', flexDirection: 'row', flexWrap: 'wrap' },
  chip: { fontSize: 10, paddingVertical: 3, paddingHorizontal: 6, border: '0.5pt solid #888', borderRadius: 3, marginRight: 6, marginBottom: 6 },
  card: { paddingVertical: 6 },
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View wrap={false}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View>{children}</View>
    </View>
  );
}

function CVDocument() {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{cv.header.fullName}</Text>
          <Text style={styles.contact}>
            {cv.header.phone} ? {cv.header.email} ? {cv.header.address}
            {cv.header.linkedin ? ` ? ${cv.header.linkedin}` : ''}
            {cv.header.website ? ` ? ${cv.header.website}` : ''}
          </Text>
        </View>

        <Section title="Profile Summary">
          <Text>{cv.summary}</Text>
        </Section>

        <Section title="Education">
          {cv.education.map((e) => (
            <View key={`${e.institution}-${e.years}`} style={{ marginBottom: 4 }}>
              <View style={styles.row}>
                <Text>{e.degree}</Text>
                <Text style={styles.muted}>{e.years}</Text>
              </View>
              <Text style={styles.muted}>{e.institution}</Text>
            </View>
          ))}
        </Section>

        <Section title="Work / Internship Experience">
          {cv.experience.map((job) => (
            <View key={`${job.company}-${job.years}`} style={styles.card}>
              <View style={styles.row}>
                <Text>{job.position}</Text>
                <Text style={styles.muted}>{job.years}</Text>
              </View>
              <Text style={styles.muted}>{job.company}</Text>
              <View style={{ marginTop: 4 }}>
                {job.points.map((p, i) => (
                  <Text key={i} style={styles.bullet}>{`? ${p}`}</Text>
                ))}
              </View>
            </View>
          ))}
        </Section>

        <Section title="Skills">
          <View style={styles.chipWrap}>
            {cv.skills.map((s) => (
              <Text key={s} style={styles.chip}>{s}</Text>
            ))}
          </View>
        </Section>

        <Section title="Certificates & Training">
          {cv.certificates.map((c) => (
            <View key={`${c.name}-${c.year}`} style={styles.row}>
              <Text>{c.name}</Text>
              <Text style={styles.muted}>{`${c.institution} ? ${c.year}`}</Text>
            </View>
          ))}
        </Section>

        <Section title="Portfolio">
          {cv.portfolio.map((p) => (
            <View key={p.title} style={{ marginBottom: 6 }}>
              <View style={styles.row}>
                <Text>{p.title}</Text>
                <Text style={styles.muted}>{p.link ? p.link : ''}</Text>
              </View>
              <Text style={styles.muted}>{p.description}</Text>
              <Text>{`Role: ${p.role} ? Tools: ${p.tools.join(', ')}`}</Text>
            </View>
          ))}
        </Section>
      </Page>
    </Document>
  );
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const download = searchParams.get('download');

  const buffer = await pdf(<CVDocument />).toBuffer();
  const headers = new Headers({
    'Content-Type': 'application/pdf',
    'Cache-Control': 'public, max-age=300',
  });
  if (download) {
    headers.set('Content-Disposition', 'attachment; filename="cv.pdf"');
  } else {
    headers.set('Content-Disposition', 'inline; filename="cv.pdf"');
  }
  return new Response(buffer, { status: 200, headers });
}
