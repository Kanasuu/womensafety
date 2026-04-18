'use client'

import { useState } from 'react'
import { FileText, BookOpen, Phone, ExternalLink, ChevronDown, Shield, Award, Scale, AlertTriangle, Search } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'

export function LegalGuidance() {
  const [openItems, setOpenItems] = useState<string[]>(['rights'])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLawCategory, setSelectedLawCategory] = useState<string | null>(null)

  const toggleOpen = (id: string) => {
    setOpenItems(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const resources = [
    {
      id: 'rights',
      title: 'Know Your Rights (India)',
      icon: Scale,
      content: [
        'Right to Safety: Under the Protection of Women from Domestic Violence Act, 2005, every woman has the right to live in a violence-free home.',
        'Right to File an FIR: Under Section 154 of CrPC, police cannot refuse to register an FIR. You can also file a Zero FIR at any police station regardless of jurisdiction.',
        'Right to Free Legal Aid: Under Section 12 of the Legal Services Authorities Act, 1987, women are entitled to free legal aid regardless of income.',
        'Right to Privacy: Under Section 228A of IPC, the identity of sexual assault victims cannot be disclosed by media or anyone.',
        'Right to File Complaint Online: You can file complaints through the National Commission for Women (NCW) online portal.',
      ],
    },
    {
      id: 'harassment',
      title: 'Dealing with Harassment (Indian Law)',
      icon: Shield,
      content: [
        'Street Harassment (Eve-teasing): Punishable under Section 354A IPC with up to 3 years imprisonment. Call 1091 (Women Helpline) immediately.',
        'Workplace Harassment: Covered under the POSH Act (Prevention of Sexual Harassment at Workplace), 2013. Every company with 10+ employees must have an Internal Complaints Committee (ICC).',
        'Online Harassment & Cyberstalking: Covered under Section 354D IPC and IT Act Sections 66A, 67. Report to Cyber Crime portal: cybercrime.gov.in.',
        'Dowry Harassment: Punishable under Section 498A IPC (cruelty by husband or relatives) and Dowry Prohibition Act, 1961.',
        'Acid Attacks: Punishable under Section 326A IPC with minimum 10 years imprisonment. Victims are entitled to free treatment and compensation.',
      ],
    },
    {
      id: 'orders',
      title: 'Protective Orders in India',
      icon: Award,
      content: [
        'Protection Order: Under Section 18 of the DV Act, the Magistrate can prohibit the respondent from committing domestic violence.',
        'Residence Order: Under Section 19 of the DV Act, the woman cannot be evicted from the shared household.',
        'Monetary Relief: Under Section 20, the Magistrate can direct payment of monetary relief for expenses, including medical and loss of earnings.',
        'Custody Order: Under Section 21, temporary custody of children can be granted to the aggrieved person.',
        'Compensation Order: Under Section 22, additional compensation for injuries and emotional distress can be directed.',
      ],
    },
    {
      id: 'ipc',
      title: 'Key IPC Sections for Women Safety',
      icon: FileText,
      content: [
        'Section 354: Assault or criminal force to woman with intent to outrage her modesty — Up to 2 years imprisonment.',
        'Section 354A: Sexual harassment — Up to 3 years imprisonment.',
        'Section 354B: Assault or use of criminal force to woman with intent to disrobe — 3 to 7 years imprisonment.',
        'Section 354C: Voyeurism — Up to 3 years for first offence, up to 7 years for second offence.',
        'Section 354D: Stalking — Up to 3 years for first offence, up to 5 years for second offence.',
        'Section 375/376: Rape — Minimum 10 years imprisonment, extendable to life imprisonment.',
        'Section 498A: Cruelty by husband or relatives — Up to 3 years imprisonment.',
        'Section 304B: Dowry death — Minimum 7 years imprisonment, extendable to life imprisonment.',
      ],
    },
  ]

  const helplines = [
    { name: 'Women Helpline (All India)', number: '181', available: '24/7', type: 'Crisis Support', description: 'Government helpline for women in distress' },
    { name: 'Police Emergency', number: '100', available: '24/7', type: 'Emergency', description: 'Immediate police assistance' },
    { name: 'National Commission for Women', number: '7827-170-170', available: '24/7', type: 'Complaints', description: 'Register complaints against women\'s rights violations' },
    { name: 'Domestic Violence Helpline', number: '181 / 1091', available: '24/7', type: 'Crisis Support', description: 'Support for domestic violence cases' },
    { name: 'Cyber Crime Helpline', number: '1930', available: '24/7', type: 'Reporting', description: 'Report online harassment, cyberstalking, morphing' },
    { name: 'Child & Women Helpline (Childline)', number: '1098', available: '24/7', type: 'Crisis Support', description: 'For minors and women facing abuse' },
    { name: 'Karnataka State Women Helpline', number: '1091', available: '24/7', type: 'State Helpline', description: 'Karnataka specific women assistance' },
    { name: 'Legal Aid (NALSA)', number: '15100', available: 'Business Hours', type: 'Legal Help', description: 'Free legal aid services across India' },
  ]

  const indianLaws = [
    {
      id: 'dv_act',
      title: 'Protection of Women from Domestic Violence Act, 2005',
      shortTitle: 'DV Act',
      description: 'Provides civil remedies including protection orders, residence orders, monetary relief, and custody orders for women facing domestic violence.',
      keyPoints: [
        'Covers physical, sexual, emotional, verbal, and economic abuse.',
        'Applies to live-in relationships as well.',
        'No need to file a criminal case — civil protection is enough.',
        'Complaints can be made to Protection Officer, police, or Magistrate.',
      ],
    },
    {
      id: 'posh',
      title: 'Sexual Harassment of Women at Workplace (Prevention) Act, 2013',
      shortTitle: 'POSH Act',
      description: 'Every employer with 10+ employees must establish an Internal Complaints Committee (ICC). Complaints must be resolved within 90 days.',
      keyPoints: [
        'Covers physical contact, demand for sexual favours, sexually coloured remarks, showing pornography.',
        'Complaint must be filed within 3 months of the incident.',
        'Employer must conduct awareness and training programs.',
        'Non-compliance by employer attracts penalty up to ₹50,000.',
      ],
    },
    {
      id: 'dowry',
      title: 'Dowry Prohibition Act, 1961',
      shortTitle: 'Dowry Act',
      description: 'Giving or taking dowry is punishable by imprisonment of not less than 5 years and fine of ₹15,000 or the value of dowry, whichever is more.',
      keyPoints: [
        'Both giving and demanding dowry are criminal offences.',
        'Dowry death (Section 304B IPC) carries minimum 7 years imprisonment.',
        'Cruelty related to dowry demands under Section 498A IPC.',
        'Burden of proof shifts to the accused when dowry death occurs within 7 years of marriage.',
      ],
    },
    {
      id: 'pocso',
      title: 'Protection of Children from Sexual Offences Act (POCSO), 2012',
      shortTitle: 'POCSO',
      description: 'Special law for protection of children (below 18) from sexual assault, harassment, and pornography.',
      keyPoints: [
        'Gender-neutral — protects boys and girls.',
        'Mandatory reporting: Anyone who knows of an offence must report it.',
        'Special courts for speedy trial.',
        'Penetrative sexual assault on child: minimum 10 years imprisonment.',
      ],
    },
  ]

  const documents = [
    { title: 'FIR Filing Guide (India)', type: 'PDF', size: '245 KB', downloads: 3421 },
    { title: 'DV Act Protection Order Template', type: 'PDF', size: '512 KB', downloads: 5841 },
    { title: 'POSH Act Complaint Template', type: 'PDF', size: '186 KB', downloads: 2156 },
    { title: 'Cyber Crime Complaint Format', type: 'PDF', size: '148 KB', downloads: 1934 },
    { title: 'Personal Safety Plan Template', type: 'PDF', size: '312 KB', downloads: 4678 },
    { title: 'Zero FIR Awareness Guide', type: 'PDF', size: '198 KB', downloads: 2890 },
  ]

  // Filter helplines based on search
  const filteredHelplines = helplines.filter(h =>
    h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.number.includes(searchQuery)
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-foreground">Legal Guidance & Resources</h2>
        <p className="text-muted-foreground">Indian laws, your rights, and emergency helplines for women safety</p>
      </div>

      {/* Emergency Hotlines */}
      <Card className="border-primary/30 bg-primary/5">
        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-3">
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              Indian Emergency Helplines
            </CardTitle>
            <div className="w-64">
              <Input
                placeholder="Search helplines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 text-sm"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2">
            {filteredHelplines.map((hotline, idx) => (
              <div key={idx} className="p-4 bg-card border border-border rounded-lg hover:border-primary/40 transition-colors">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{hotline.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">{hotline.description}</p>
                    <p className="text-lg font-mono font-bold text-primary mt-2">{hotline.number}</p>
                    <div className="flex gap-2 mt-2">
                      <Badge variant="outline" className="text-xs">{hotline.available}</Badge>
                      <Badge variant="secondary" className="text-xs">{hotline.type}</Badge>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-primary border-primary hover:bg-primary hover:text-white"
                    onClick={() => window.open(`tel:${hotline.number.replace(/[^0-9]/g, '')}`, '_self')}
                  >
                    <Phone className="h-3.5 w-3.5 mr-1" />
                    Call
                  </Button>
                </div>
              </div>
            ))}
          </div>
          {filteredHelplines.length === 0 && (
            <p className="text-center text-muted-foreground py-4 text-sm">No helplines match your search.</p>
          )}
        </CardContent>
      </Card>

      {/* Know Your Rights - Expandable */}
      <Card>
        <CardHeader>
          <CardTitle>Know Your Rights (India)</CardTitle>
          <CardDescription>Essential legal information under Indian law</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {resources.map((resource) => {
            const Icon = resource.icon
            const isOpen = openItems.includes(resource.id)
            return (
              <Collapsible key={resource.id} open={isOpen} onOpenChange={() => toggleOpen(resource.id)}>
                <CollapsibleTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between h-auto py-3 hover:bg-muted"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-primary" />
                      <span className="text-left font-medium">{resource.title}</span>
                    </span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="pt-4 pl-8 space-y-2 pb-4">
                  {resource.content.map((item, idx) => (
                    <div key={idx} className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <p className="text-sm text-foreground leading-relaxed">{item}</p>
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            )
          })}
        </CardContent>
      </Card>

      {/* Indian Laws - Detailed Cards */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Key Indian Laws for Women Protection</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {indianLaws.map((law) => {
            const isExpanded = selectedLawCategory === law.id
            return (
              <Card
                key={law.id}
                className={`cursor-pointer transition-all duration-200 ${isExpanded ? 'border-primary shadow-md col-span-1 md:col-span-2' : 'hover:border-primary/40'}`}
                onClick={() => setSelectedLawCategory(isExpanded ? null : law.id)}
              >
                <CardContent className="pt-6 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Badge variant="secondary" className="text-xs mb-2">{law.shortTitle}</Badge>
                      <p className="font-semibold text-sm">{law.title}</p>
                    </div>
                    <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform shrink-0 mt-1 ${isExpanded ? 'rotate-180' : ''}`} />
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{law.description}</p>

                  {isExpanded && (
                    <div className="pt-3 border-t border-border space-y-2">
                      <p className="text-xs font-semibold text-primary">Key Points:</p>
                      {law.keyPoints.map((point, idx) => (
                        <div key={idx} className="flex gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                          <p className="text-sm text-foreground">{point}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Important Online Portals */}
      <Card className="border-amber-200/50 bg-amber-50/30 dark:border-amber-800/30 dark:bg-amber-950/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ExternalLink className="h-5 w-5 text-amber-600" />
            Important Online Portals
          </CardTitle>
          <CardDescription>File complaints and access services online</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2">
            {[
              { name: 'National Commission for Women', url: 'https://ncw.nic.in', desc: 'File complaints online to NCW' },
              { name: 'Cyber Crime Portal', url: 'https://cybercrime.gov.in', desc: 'Report cyber crimes and online harassment' },
              { name: 'E-FIR Portal', url: 'https://digitalpolice.gov.in', desc: 'File FIR online (state-wise portals)' },
              { name: 'NALSA Free Legal Aid', url: 'https://nalsa.gov.in', desc: 'Apply for free legal services' },
              { name: 'She-Box (POSH Complaints)', url: 'https://shebox.nic.in', desc: 'File workplace sexual harassment complaints' },
              { name: 'Mahila E-Haat', url: 'https://mahilaehaat-rmk.gov.in', desc: 'Women empowerment and financial support' },
            ].map((portal, idx) => (
              <Button
                key={idx}
                variant="outline"
                className="h-auto py-3 flex-col items-start justify-start gap-1 text-left hover:border-primary"
                onClick={() => window.open(portal.url, '_blank')}
              >
                <span className="font-semibold text-sm">{portal.name}</span>
                <span className="text-xs text-muted-foreground">{portal.desc}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Downloadable Resources */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Downloadable Templates & Guides
          </CardTitle>
          <CardDescription>Use these resources to prepare documentation under Indian law</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {documents.map((doc, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">{doc.title}</p>
                    <p className="text-xs text-muted-foreground">{doc.type} • {doc.size}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Button size="sm" variant="ghost">Download</Button>
                  <p className="text-xs text-muted-foreground mt-1">{doc.downloads.toLocaleString()} downloads</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Legal Consultation */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Need Legal Consultation?</CardTitle>
          <CardDescription>Connect with qualified legal professionals in India</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-foreground">
            Under the Legal Services Authorities Act, 1987, every woman in India is entitled to <strong>free legal aid</strong> regardless of income. 
            Contact your nearest District Legal Services Authority (DLSA) or call <strong className="text-primary font-mono">15100</strong> (NALSA helpline).
          </p>
          <Button className="w-full" onClick={() => window.open('https://nalsa.gov.in', '_blank')}>
            <ExternalLink className="h-4 w-4 mr-2" />
            Visit NALSA for Free Legal Aid
          </Button>
          <p className="text-xs text-muted-foreground text-center">
            Legal aid is your fundamental right under Article 39A of the Indian Constitution
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
