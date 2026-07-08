import React from 'react'
import { companyData } from '../data/legal-texts'
import {
  LegalLayout,
  LegalHeading,
  LegalText,
  LegalList,
  LegalItem,
} from '../components/ui/legal'

export function TermosUso() {
  return (
    <LegalLayout title="Termos de Uso" updatedAt="Julho de 2025">
      <LegalText>
        Estes Termos de Uso regem o acesso e a utilização do site institucional operado pela{' '}
        {companyData.razaoSocial} ({companyData.nomeFantasia}), inscrita no CNPJ {companyData.cnpj}.
        Ao acessar e navegar por este site, você concorda integralmente com as condições abaixo. Caso
        não concorde, solicitamos que não utilize o site.
      </LegalText>

      <LegalHeading>1. Objeto</LegalHeading>
      <LegalText>
        Este site tem caráter informativo e institucional, destinado a apresentar os produtos,
        serviços e conteúdos da {companyData.nomeFantasia}, bem como a viabilizar o contato com nossa
        equipe.
      </LegalText>

      <LegalHeading>2. Condições de uso</LegalHeading>
      <LegalText>Ao utilizar este site, você se compromete a:</LegalText>
      <LegalList>
        <LegalItem>Fornecer informações verdadeiras e atualizadas em nossos formulários.</LegalItem>
        <LegalItem>
          Não utilizar o site para fins ilícitos, fraudulentos ou que violem estes termos ou a
          legislação vigente.
        </LegalItem>
        <LegalItem>
          Não tentar obter acesso não autorizado a sistemas, dados ou áreas restritas do site.
        </LegalItem>
      </LegalList>

      <LegalHeading>3. Propriedade intelectual</LegalHeading>
      <LegalText>
        Todo o conteúdo deste site — incluindo textos, marcas, logotipos, imagens, layout e código —
        é de titularidade da {companyData.nomeFantasia} ou de seus licenciadores, sendo protegido
        pela legislação de propriedade intelectual. É vedada a reprodução, distribuição ou
        modificação sem autorização prévia e por escrito.
      </LegalText>

      <LegalHeading>4. Limitação de responsabilidade</LegalHeading>
      <LegalText>
        O conteúdo é fornecido "no estado em que se encontra", com finalidade informativa. A{' '}
        {companyData.nomeFantasia} empreende esforços para manter as informações corretas e
        atualizadas, mas não garante a ausência de imprecisões nem se responsabiliza por decisões
        tomadas exclusivamente com base no conteúdo do site.
      </LegalText>

      <LegalHeading>5. Links para sites de terceiros</LegalHeading>
      <LegalText>
        Este site pode conter links para páginas de terceiros. Não nos responsabilizamos pelo
        conteúdo, pelas práticas de privacidade ou pelos serviços oferecidos por esses sites, cujo
        acesso ocorre por conta e risco do usuário.
      </LegalText>

      <LegalHeading>6. Proteção de dados</LegalHeading>
      <LegalText>
        O tratamento de dados pessoais realizado por meio deste site observa a nossa Política de
        Privacidade e Cookies, que integra estes Termos de Uso e está disponível para consulta.
      </LegalText>

      <LegalHeading>7. Alterações dos termos</LegalHeading>
      <LegalText>
        Podemos alterar estes Termos de Uso a qualquer momento, com efeitos a partir da sua
        publicação neste site. Recomendamos a revisão periódica deste documento.
      </LegalText>

      <LegalHeading>8. Legislação e foro</LegalHeading>
      <LegalText>
        Estes termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da
        comarca de Curitiba/PR para dirimir eventuais controvérsias, com renúncia a qualquer outro,
        por mais privilegiado que seja.
      </LegalText>

      <LegalHeading>9. Contato</LegalHeading>
      <LegalText>
        Em caso de dúvidas sobre estes Termos de Uso, entre em contato pelo e-mail{' '}
        {companyData.emailContato} ou pelo telefone {companyData.telefone}.
      </LegalText>
    </LegalLayout>
  )
}
