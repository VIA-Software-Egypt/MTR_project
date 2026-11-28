from pathlib import Path

from pypdf import PdfReader, PdfWriter


root = Path(__file__).resolve().parents[1]
source = Path(__file__).with_name('render')
destination = root / 'MARtech Design' / 'MARtech Design Review.pdf'
inputs = [
    ('01-cover', 'Design Review'),
    ('02-landing', 'Header and hero'),
    ('03-landing', 'Solutions and engineering'),
    ('04-landing', 'Technology and project stages'),
    ('05-landing', 'Support and frequently asked questions'),
    ('06-landing', 'Consultation and footer'),
    ('07-responsive', 'Responsive layouts'),
    ('08-system', 'Design system foundations'),
    ('09-system', 'Design system components'),
    ('10-system', 'Interaction states and implementation notes'),
]

writer = PdfWriter()
for index, (filename, label) in enumerate(inputs):
    document = PdfReader(source / f'{filename}.pdf')
    if len(document.pages) != 1:
        raise ValueError(f'{filename} has {len(document.pages)} pages')
    writer.add_page(document.pages[0])
    writer.add_outline_item(label, index)
writer.add_metadata({'/Title': 'MAR.tech | Landing Page Design Review', '/Lang': 'ar', '/Subject': 'Responsive landing page and design system'})
with destination.open('wb') as output:
    writer.write(output)

review = PdfReader(destination)
assert len(review.pages) == len(inputs) == len(review.outline)
assert all(page.extract_text().strip() for page in review.pages)
print(f'Assembled {len(review.pages)} pages: {destination}')
