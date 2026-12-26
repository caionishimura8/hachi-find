/* Hachi Find · textos das páginas institucionais (Sobre, Contato, Termos, Privacidade) em 5 idiomas.
   Os dados do responsável ficam em SITE (shared.js): edite lá. */
const PG={
pt:{
 owner_t:"Responsável pelo site",o_name:"Responsável",o_phone:"Telefone",o_mail:"E-mail",o_addr:"Endereço",o_addr_v:"Informado mediante solicitação pelo e-mail ou telefone acima.",o_upd:"Última atualização",
 about:{title:"Sobre o Hachi Find",sub:"Empresas e serviços no Japão, no seu idioma.",s:[
  ["O que é",["O Hachi Find é uma plataforma que reúne empresas e prestadores de serviço no Japão em português, inglês, japonês, chinês e espanhol. Você busca por serviço e região, envia uma mensagem no seu idioma e o pedido chega traduzido para a empresa.","Também temos roteiros de viagem personalizados, com um mapa dos lugares e um calendário de eventos pelo Japão todo."]],
  ["Para quem é",["• Quem mora ou está de passagem no Japão e precisa de eletricista, tradutor, imobiliária, restaurante, mercado e muito mais.","• Empresas que querem ser encontradas por clientes de várias nacionalidades.","• Viajantes que querem montar um roteiro sem complicação."]],
  ["Como nos mantemos",["O plano básico para empresas não tem mensalidade. Os planos com mais destaque são pagos, e os valores aparecem na página de cadastro de empresas. A busca e os roteiros são gratuitos para quem usa."]],
  ["Importante saber",["O Hachi Find é uma plataforma de apresentação e contato: não somos parte dos serviços contratados entre você e as empresas. Os roteiros são sugestões geradas por regras e podem mudar; confirme horários, preços e eventos antes de ir. O site está em fase de lançamento e melhora a cada semana."]]]},
 biz:{"title": "Para empresas", "sub": "Receba pedidos de clientes estrangeiros, sem barreira de idioma.", "s": [["Como funciona", ["• O cliente escreve na página da sua empresa, no idioma dele.", "• A mensagem é traduzida e resumida em japonês com ajuda de IA.", "• Você recebe um aviso com um link seguro da conversa e responde por ele, em japonês, do jeito que já está acostumado.", "• O cliente recebe a sua resposta traduzida para o idioma dele."]], ["Condição para parceiros fundadores", ["Estamos em fase de lançamento e abrindo vagas para empresas parceiras fundadoras. A taxa de cadastro é de ¥11.000 (税込), paga uma única vez, sem mensalidade. Condição válida até 31 de março de 2027.", "Parceiros fundadores recebem: selo de parceiro fundador, ajuda no cadastro, prioridade de exibição na categoria e região no lançamento e um relatório de visualizações e mensagens.", "Não prometemos número de clientes ou pedidos: o Hachi Find coloca sua empresa na frente de quem procura e traduz a conversa."]], ["Depois do cadastro", ["• Cada cadastro é analisado manualmente pela nossa equipe antes de ir ao ar.", "• O pagamento é por transferência bancária; os dados são enviados por e-mail depois da aprovação.", "• Sua página entra no ar após a aprovação e a confirmação do pagamento.", "• Para alterar dados ou pedir a remoção da página, escreva para o contato abaixo."]], ["Privacidade das mensagens", ["As mensagens são usadas só para entregar e traduzir o contato entre cliente e empresa. Não vendemos dados. Veja a Política de privacidade."]], ["Perguntas honestas", ["O Hachi Find é novo? Sim, estamos em fase de lançamento e por isso não mostramos números de uso inflados.", "Preciso falar outro idioma? Não, você recebe e responde em japonês.", "Há mensalidade? Não no plano básico. Planos com mais destaque poderão existir no futuro, com valor claro para a empresa."]]], "btn_reg": "Cadastrar minha empresa"},
 contact:{title:"Contato",sub:"Fale com a gente por e-mail, telefone ou WhatsApp.",s:[
  ["Fale conosco",["Dúvidas, sugestões, pedidos sobre seus dados pessoais ou denúncia de conteúdo: use um dos canais abaixo."]],
  ["Empresas",["Para cadastrar sua empresa, escolher um plano ou tirar dúvidas sobre pagamento, use a página de cadastro de empresas ou fale pelo WhatsApp."]]],btn_mail:"Enviar e-mail",btn_wa:"Falar no WhatsApp",btn_tel:"Ligar"},
 terms:{title:"Termos de uso",sub:"Regras simples para usar o Hachi Find.",s:[
  ["1. Sobre estes termos",["Ao usar o Hachi Find você concorda com estes termos. Se não concordar, não use o site. Podemos atualizar os termos; a data da última atualização aparece nesta página."]],
  ["2. O serviço",["O Hachi Find reúne informações de empresas e ajuda você a entrar em contato com elas. Não somos parte dos contratos, pagamentos ou serviços acertados entre usuários e empresas, e não garantimos a qualidade, o preço ou a disponibilidade de nenhum serviço anunciado."]],
  ["3. Conta e uso correto",["• Dê informações verdadeiras e mantenha a sua senha em segurança.","• Não publique conteúdo ilegal, ofensivo, enganoso ou que viole direitos de outras pessoas.","• Não tente invadir, sobrecarregar ou copiar o site de forma automática.","Podemos remover conteúdo e suspender contas que descumpram estas regras."]],
  ["4. Empresas anunciantes",["A empresa é responsável pela veracidade dos dados, fotos e textos que cadastra e declara ter direito de usá-los. Todo cadastro passa por análise da nossa equipe antes de aparecer no site, e podemos recusar ou remover anúncios."]],
  ["5. Planos e pagamento",["O plano básico não tem mensalidade. Os demais planos e a taxa de cadastro única (¥11.000 em todos os planos, 税込) estão informados na página de cadastro de empresas. O pagamento é feito por transferência bancária, com os dados exibidos logo após o cadastro, e o plano é ativado depois da confirmação. Quando houver mudança de valores, ela será informada antes da cobrança."]],
  ["6. Roteiros, eventos e mapas",["Os roteiros, as dicas e a agenda de eventos são sugestões. Datas, horários e preços podem mudar. Confirme sempre nas fontes oficiais antes de viajar. Os mapas usam dados do OpenStreetMap e do Google Maps."]],
  ["7. Comentários",["Comentários em páginas de empresas são públicos e de responsabilidade de quem escreve. Respeite as pessoas e não publique dados pessoais de terceiros."]],
  ["8. Limite de responsabilidade",["No limite permitido pela lei, o Hachi Find não se responsabiliza por danos decorrentes do uso do site ou de negociações entre usuários e empresas. O site pode ficar indisponível por manutenção ou falhas."]],
  ["9. Lei aplicável",["Estes termos seguem as leis do Japão. Eventuais disputas serão levadas ao foro competente no Japão."]],
  ["10. Informações comerciais (特定商取引法に基づく表記)",["Nome do serviço: Hachi Find · Responsável: {owner} · Telefone: {phone} · E-mail: {mail} · Endereço: {addr}. Preço: conforme a página de cadastro de empresas. Pagamento: transferência bancária. Prazo: o plano é ativado após a confirmação do pagamento. Cancelamento: peça pelo e-mail ou telefone acima antes do início do período contratado."]]]},
 privacy:{title:"Política de privacidade",sub:"Como cuidamos dos seus dados pessoais.",s:[
  ["1. Quem é responsável",["O responsável pelo tratamento dos dados é {owner} (veja os contatos no fim da página). Seguimos a Lei de Proteção de Informações Pessoais do Japão (APPI)."]],
  ["2. Dados que coletamos",["• Conta: nome, e-mail e, se você informar, telefone.","• Uso do site: estatísticas anônimas de visitas e cliques (Google Analytics), sem anúncios.","• Empresas: nome, categoria, local, descrição, logo, fotos, endereço, redes sociais e canais de contato que você cadastra.","• Uso: roteiros, pontos de viagem, curtidas, comentários e a contagem de visitas das páginas.","• No seu aparelho: idioma escolhido e sessão de login, guardados no armazenamento local do navegador."]],
  ["3. Para que usamos",["Para criar sua conta, mostrar empresas, traduzir (com IA) e encaminhar mensagens entre clientes e empresas, salvar seus roteiros e progresso, evitar abusos e melhorar o site. Não vendemos seus dados. Ao enviar uma mensagem, seu nome, idioma e contato são compartilhados com a empresa escolhida. Se você estiver logado, a conversa fica salva na sua conta (aba Mensagens) e, para a empresa, na conta dela."]],
  ["4. Com quem compartilhamos",["• Supabase: banco de dados e login.","• Vercel: hospedagem do site.","• Google Maps e OpenStreetMap: mapas exibidos nas páginas de empresas e nos roteiros; ao abrir o mapa, seu navegador se conecta a esses serviços.","• Mensagens enviadas a uma empresa são entregues a essa empresa. Dados publicados por empresas e seus comentários são públicos."]],
  ["5. Por quanto tempo",["Guardamos os dados enquanto a conta ou o anúncio estiver ativo e pelo tempo necessário para cumprir obrigações legais. Você pode pedir a exclusão a qualquer momento."]],
  ["6. Seus direitos",["Você pode pedir para ver, corrigir, parar de usar ou apagar seus dados pessoais. Escreva para o e-mail de contato e responderemos assim que possível, depois de confirmar a sua identidade."]],
  ["7. Segurança",["Usamos conexão segura (HTTPS) e regras de acesso no banco de dados para que cada pessoa veja só o que pode. Nenhum sistema é 100% seguro; se ocorrer um incidente relevante, avisaremos as pessoas afetadas."]],
  ["8. Crianças",["O site não é voltado a menores de 13 anos e não coletamos dados deles de propósito."]],
  ["9. Mudanças",["Podemos atualizar esta política. A data da última atualização aparece no fim da página."]]]},
 },
en:{
 owner_t:"Site operator",o_name:"Operator",o_phone:"Phone",o_mail:"E-mail",o_addr:"Address",o_addr_v:"Provided on request by e-mail or phone above.",o_upd:"Last updated",
 about:{title:"About Hachi Find",sub:"Businesses and services in Japan, in your language.",s:[
  ["What it is",["Hachi Find brings together businesses and service providers in Japan in Portuguese, English, Japanese, Chinese and Spanish. Search by service and area, send a message in your language, and the request reaches the business translated.","We also offer personalized trip itineraries, with a map of places and a calendar of events all over Japan."]],
  ["Who it's for",["• People living in or visiting Japan who need an electrician, translator, real estate agent, restaurant, grocery store and more.","• Businesses that want to be found by customers of many nationalities.","• Travelers who want an easy itinerary."]],
  ["How we sustain it",["The basic plan for businesses has no monthly fee. Plans with more visibility are paid, and prices are shown on the business sign-up page. Search and itineraries are free for users."]],
  ["Good to know",["Hachi Find is a listing and contact platform: we are not a party to services agreed between you and businesses. Itineraries are rule-based suggestions and may change; confirm hours, prices and events before you go. The site is in its launch phase and improves every week."]]]},
 biz:{"title": "For businesses", "sub": "Get inquiries from foreign customers, without the language barrier.", "s": [["How it works", ["• The customer writes on your business page in their own language.", "• The message is translated and summarized into Japanese with AI help.", "• You receive a notice with a secure link to the conversation and reply there, in Japanese, the way you already do.", "• The customer receives your reply translated into their language."]], ["Founding partner offer", ["We are in our launch phase and opening spots for founding partner businesses. The sign-up fee is ¥11,000 (tax included), paid once, with no monthly fee. This offer is valid until March 31, 2027.", "Founding partners get a founding-partner badge, help with sign-up, priority placement in their category and region at launch, and a report of views and messages.", "We do not promise a number of customers or orders: Hachi Find puts your business in front of people searching and translates the conversation."]], ["After you sign up", ["• Every sign-up is reviewed manually by our team before going live.", "• Payment is by bank transfer; the details are emailed after approval.", "• Your page goes live after approval and payment confirmation.", "• To change your details or ask for removal, write to the contact below."]], ["Message privacy", ["Messages are used only to deliver and translate contact between customer and business. We do not sell data. See the Privacy policy."]], ["Honest answers", ["Is Hachi Find new? Yes, we are in our launch phase, so we do not show inflated usage numbers.", "Do I need another language? No, you receive and reply in Japanese.", "Is there a monthly fee? Not on the basic plan. Higher-visibility plans may come later, with clear value for the business."]]], "btn_reg": "Register my business"},
 contact:{title:"Contact",sub:"Reach us by e-mail, phone or WhatsApp.",s:[
  ["Get in touch",["Questions, suggestions, requests about your personal data or content reports: use any channel below."]],
  ["Businesses",["To register your business, choose a plan or ask about payment, use the business sign-up page or message us on WhatsApp."]]],btn_mail:"Send e-mail",btn_wa:"Chat on WhatsApp",btn_tel:"Call"},
 terms:{title:"Terms of use",sub:"Simple rules for using Hachi Find.",s:[
  ["1. About these terms",["By using Hachi Find you agree to these terms. If you do not agree, please do not use the site. We may update the terms; the date of the last update is shown on this page."]],
  ["2. The service",["Hachi Find gathers business information and helps you contact businesses. We are not a party to contracts, payments or services agreed between users and businesses, and we do not guarantee the quality, price or availability of any listed service."]],
  ["3. Account and proper use",["• Give accurate information and keep your password safe.","• Do not post unlawful, offensive or misleading content, or content that violates others' rights.","• Do not try to hack, overload or automatically scrape the site.","We may remove content and suspend accounts that break these rules."]],
  ["4. Advertising businesses",["Businesses are responsible for the accuracy of the data, photos and text they submit and confirm they have the right to use them. Every listing is reviewed by our team before it appears, and we may refuse or remove listings."]],
  ["5. Plans and payment",["The basic plan has no monthly fee. Other plans and the one-time sign-up fee (¥11,000 on all plans, tax included) are shown on the business sign-up page. Payment is by bank transfer, with details shown right after sign-up, and the plan is activated after confirmation. Any price change will be announced before billing."]],
  ["6. Itineraries, events and maps",["Itineraries, tips and the events calendar are suggestions. Dates, hours and prices may change. Always confirm with official sources before traveling. Maps use data from OpenStreetMap and Google Maps."]],
  ["7. Comments",["Comments on business pages are public and the author's responsibility. Be respectful and do not post other people's personal data."]],
  ["8. Limitation of liability",["To the extent permitted by law, Hachi Find is not liable for damages from using the site or from dealings between users and businesses. The site may be unavailable during maintenance or failures."]],
  ["9. Governing law",["These terms are governed by the laws of Japan. Any dispute will be brought before the competent court in Japan."]],
  ["10. Commercial information (特定商取引法に基づく表記)",["Service: Hachi Find · Operator: {owner} · Phone: {phone} · E-mail: {mail} · Address: {addr}. Price: as shown on the business sign-up page. Payment: bank transfer. Timing: the plan is activated after payment is confirmed. Cancellation: ask by e-mail or phone above before the contracted period starts."]]]},
 privacy:{title:"Privacy policy",sub:"How we look after your personal data.",s:[
  ["1. Who is responsible",["The controller of personal data is {owner} (contact details at the bottom of this page). We follow Japan's Act on the Protection of Personal Information (APPI)."]],
  ["2. Data we collect",["• Account: name, e-mail and, if you provide it, phone.","• Site use: anonymous visit and click statistics (Google Analytics), no advertising.","• Businesses: name, category, location, description, logo, photos, address, social links and contact channels you enter.","• Usage: itineraries, trip points, likes, comments and page visit counts.","• On your device: chosen language and login session, kept in the browser's local storage."]],
  ["3. What we use it for",["To create your account, show businesses, translate (with AI) and forward messages between customers and businesses, save your itineraries and progress, prevent abuse and improve the site. We do not sell your data. When you send a message, your name, language and contact are shared with the business you chose. If you are logged in, the conversation is saved to your account (Messages tab) and to the business's account."]],
  ["4. Who we share it with",["• Supabase: database and login.","• Vercel: site hosting.","• Google Maps and OpenStreetMap: maps shown on business pages and itineraries; when a map opens, your browser connects to these services.","• Messages sent to a business are delivered to that business. Data published by businesses and comments are public."]],
  ["5. How long we keep it",["We keep data while the account or listing is active and as long as needed to meet legal obligations. You can ask for deletion at any time."]],
  ["6. Your rights",["You can ask to see, correct, stop using or delete your personal data. Write to the contact e-mail and we will reply as soon as possible after confirming your identity."]],
  ["7. Security",["We use secure connections (HTTPS) and database access rules so each person sees only what they should. No system is 100% secure; if a significant incident occurs, we will notify affected people."]],
  ["8. Children",["The site is not aimed at children under 13 and we do not knowingly collect their data."]],
  ["9. Changes",["We may update this policy. The date of the last update is shown at the end of the page."]]]},
 },
ja:{
 owner_t:"運営者情報",o_name:"運営責任者",o_phone:"電話",o_mail:"メール",o_addr:"所在地",o_addr_v:"ご請求があれば、上記のメールまたは電話で遅滞なく開示します。",o_upd:"最終更新",
 about:{title:"Hachi Findについて",sub:"日本の企業とサービスを、あなたの言語で。",s:[
  ["サービス概要",["Hachi Findは、日本の企業やサービス提供者をポルトガル語・英語・日本語・中国語・スペイン語で探せるプラットフォームです。サービスと地域で検索し、自分の言語でメッセージを送ると、翻訳されて企業に届きます。","地図つきの旅行プランや、日本全国のイベントカレンダーもご利用いただけます。"]],
  ["こんな方に",["・日本在住または滞在中で、電気工事、翻訳、不動産、飲食店、食料品店などを探している方","・多国籍のお客様に見つけてもらいたい企業","・手軽に旅行プランを作りたい旅行者"]],
  ["運営について",["企業向けの基本プランは月額無料です。より目立つプランは有料で、料金は企業登録ページに表示しています。検索とプラン作成は利用者は無料です。"]],
  ["ご注意",["Hachi Findは掲載と連絡のためのプラットフォームであり、利用者と企業の間で取り決めたサービスの当事者ではありません。旅行プランはルールに基づく提案で、変更されることがあります。営業時間・料金・イベントは出発前にご確認ください。サイトは公開準備中で、毎週改善しています。"]]]},
 biz:{"title": "企業の皆さまへ", "sub": "外国人のお客様からの問い合わせを、言語の壁なく受け取る。", "s": [["仕組み", ["・お客様が、貴社のページに母国語で問い合わせを書きます。", "・メッセージはAIの助けを借りて日本語に翻訳・要約されます。", "・貴社には会話の安全なリンクが通知され、そこからいつも通り日本語で返信します。", "・お客様には、返信がお客様の言語に翻訳されて届きます。"]], ["創設パートナー企業の条件", ["現在、創設パートナー企業様を募集しております。掲載料は一回のみ11,000円（税込）、月額費用はかかりません。本条件は2027年3月31日までです。", "創設パートナー様には、創設パートナーバッジ、登録のサポート、開始時のカテゴリー・地域での優先表示、閲覧数・メッセージ数のレポートをご提供します。", "お客様の数や問い合わせ件数をお約束するものではありません。Hachi Findは、探している方の目に貴社を届け、やり取りを翻訳します。"]], ["登録後の流れ", ["・登録内容は、公開前に担当者が一件ずつ確認します。", "・お支払いは銀行振込です。承認後にメールで振込先をご案内します。", "・承認とご入金の確認後にページが公開されます。", "・内容の変更や掲載の削除は、下記の連絡先までご連絡ください。"]], ["メッセージのプライバシー", ["メッセージは、お客様と企業との連絡の配信と翻訳のためだけに使用します。データを販売することはありません。プライバシーポリシーをご覧ください。"]], ["正直なご質問への回答", ["Hachi Findは新しいサービスですか？はい、現在は開始期にあるため、水増しした利用数は表示しておりません。", "他の言語が必要ですか？いいえ、日本語で受信・返信できます。", "月額費用はありますか？ベーシックプランにはありません。より目立つプランは今後、企業様に明確な価値がある形で提供する予定です。"]]], "btn_reg": "企業登録をする"},
 contact:{title:"お問い合わせ",sub:"メール、電話、WhatsAppでご連絡ください。",s:[
  ["ご連絡先",["ご質問、ご提案、個人情報に関するご請求、コンテンツの通報は、以下のいずれかの方法でご連絡ください。"]],
  ["企業の方へ",["企業登録、プラン選択、お支払いに関するご質問は、企業登録ページまたはWhatsAppでどうぞ。"]]],btn_mail:"メールを送る",btn_wa:"WhatsAppで連絡",btn_tel:"電話する"},
 terms:{title:"利用規約",sub:"Hachi Findをご利用いただくためのシンプルなルールです。",s:[
  ["1. 本規約について",["Hachi Findを利用することで、本規約に同意したものとみなします。同意いただけない場合は利用をお控えください。規約は更新されることがあり、最終更新日をこのページに表示します。"]],
  ["2. サービスの内容",["Hachi Findは企業情報を掲載し、企業への連絡を手助けします。利用者と企業の間の契約・支払い・サービスの当事者ではなく、掲載サービスの品質・価格・提供状況は保証しません。"]],
  ["3. アカウントと適切な利用",["・正確な情報を入力し、パスワードを安全に管理してください。","・違法、攻撃的、誤解を招く内容や、他者の権利を侵害する内容を投稿しないでください。","・不正アクセス、過負荷、自動的な情報収集をしないでください。","違反した場合、コンテンツの削除やアカウントの停止を行うことがあります。"]],
  ["4. 掲載企業",["企業は登録するデータ・写真・文章の正確性に責任を持ち、使用する権利があることを保証します。すべての登録は当社の確認後に掲載され、掲載の拒否や削除を行うことがあります。"]],
  ["5. プランとお支払い",["基本プランは月額無料です。その他のプランと初回登録料（全プラン共通で11,000円・税込）は企業登録ページに表示しています。お支払いは銀行振込で、振込先は登録直後に表示されます。入金確認後にプランが有効になります。料金を変更する場合は請求前にお知らせします。"]],
  ["6. 旅行プラン・イベント・地図",["旅行プラン、ヒント、イベント情報は提案です。日時・営業時間・料金は変更されることがあります。旅行前に公式情報をご確認ください。地図はOpenStreetMapとGoogleマップのデータを使用しています。"]],
  ["7. コメント",["企業ページのコメントは公開され、投稿者が責任を負います。相手を尊重し、他人の個人情報を投稿しないでください。"]],
  ["8. 免責",["法令で認められる範囲で、当サイトの利用や利用者と企業の取引から生じた損害について責任を負いません。メンテナンスや障害で利用できないことがあります。"]],
  ["9. 準拠法",["本規約は日本法に準拠し、紛争は日本の管轄裁判所で解決します。"]],
  ["10. 特定商取引法に基づく表記",["サービス名：Hachi Find ／ 運営責任者：{owner} ／ 電話：{phone} ／ メール：{mail} ／ 所在地：{addr}。 販売価格：企業登録ページに表示。 支払方法：銀行振込。 サービス提供時期：入金確認後に有効化。 解約：契約期間の開始前に上記のメールまたは電話でお申し出ください。"]]]},
 privacy:{title:"プライバシーポリシー",sub:"個人情報の取り扱いについて。",s:[
  ["1. 管理責任者",["個人情報の管理責任者は{owner}です（連絡先はページ下部）。日本の個人情報保護法（APPI）に従って取り扱います。"]],
  ["2. 取得する情報",["・アカウント：氏名、メール、任意で電話番号","・サイト利用：訪問・クリックの匿名統計（Google Analytics）。広告は行いません。","・企業：企業名、カテゴリ、所在地、説明、ロゴ、写真、住所、SNS、連絡手段（登録時に入力されたもの）","・利用状況：旅行プラン、旅程の地点、いいね、コメント、ページの訪問数","・端末内：選択した言語とログイン状態（ブラウザのローカルストレージ）"]],
  ["3. 利用目的",["アカウントの作成、企業の表示、お客様と企業間のメッセージのAI翻訳と転送、旅行プランと進捗の保存、不正の防止、サイト改善のために利用します。個人情報を販売することはありません。お問い合わせを送信すると、お名前・言語・連絡先が選択した企業に共有されます。ログイン中は、会話があなたのアカウント（メッセージ）と企業のアカウントに保存されます。"]],
  ["4. 第三者への提供・委託",["・Supabase：データベースとログイン","・Vercel：サイトのホスティング","・Googleマップ、OpenStreetMap：企業ページと旅程の地図表示（地図を開くとブラウザがこれらのサービスに接続します）","・企業宛てのメッセージは当該企業に届きます。企業が公開した情報とコメントは公開されます。"]],
  ["5. 保存期間",["アカウントや掲載が有効な間、および法令上必要な期間保存します。削除はいつでも請求できます。"]],
  ["6. 開示・訂正・削除等の請求",["保有個人データの開示、訂正、利用停止、削除を請求できます。連絡先のメールにご連絡ください。本人確認のうえ、できるだけ早く対応します。"]],
  ["7. 安全管理",["HTTPS通信とデータベースのアクセス制御により、各自が閲覧できる範囲を制限しています。重大な事故が起きた場合は、影響を受ける方にお知らせします。"]],
  ["8. 子ども",["13歳未満の方は対象としておらず、意図的に情報を取得しません。"]],
  ["9. 改定",["本ポリシーは更新されることがあります。最終更新日はページ末尾に表示します。"]]]},
 },
zh:{
 owner_t:"网站运营者",o_name:"负责人",o_phone:"电话",o_mail:"邮箱",o_addr:"地址",o_addr_v:"如有需要，可通过上述邮箱或电话索取。",o_upd:"最后更新",
 about:{title:"关于 Hachi Find",sub:"用您的语言，找到日本的商家与服务。",s:[
  ["这是什么",["Hachi Find 汇集日本的商家和服务提供者，支持葡萄牙语、英语、日语、中文和西班牙语。按服务和地区搜索，用您的语言发消息，需求会翻译后送达商家。","我们还提供带地图的定制行程，以及日本各地的活动日历。"]],
  ["适合谁",["• 住在或来日本旅居、需要电工、翻译、房产中介、餐厅、超市等服务的人","• 希望被各国客户找到的商家","• 想轻松做行程的旅行者"]],
  ["我们如何维持运营",["商家基础套餐无月费。曝光更多的套餐为付费，价格显示在商家登记页面。搜索和行程对用户免费。"]],
  ["请注意",["Hachi Find 是展示与联系平台，不是用户与商家之间所达成服务的当事方。行程是基于规则的建议，可能变化；出发前请确认时间、价格和活动。网站正处于上线阶段，每周都在改进。"]]]},
 biz:{"title": "企业专区", "sub": "无语言障碍，接收外国客户的咨询。", "s": [["运作方式", ["• 客户用自己的语言在贵公司页面留言。", "• 消息在AI协助下翻译并概括为日语。", "• 您会收到包含安全对话链接的通知，并通过该链接用日语照常回复。", "• 客户收到翻译成自己语言的回复。"]], ["创始合作伙伴条件", ["目前处于启动阶段，正在招募创始合作伙伴企业。登记费为11,000日元（含税），仅需支付一次，无月费。此条件有效期至2027年3月31日。", "创始合作伙伴可获得创始伙伴徽章、登记协助、启动时在所属类别和地区的优先展示，以及浏览量和消息数报告。", "我们不承诺客户数量或订单数量：Hachi Find 帮您的企业出现在搜索者面前，并翻译双方的沟通。"]], ["登记之后", ["• 每份登记在上线前都由我们团队人工审核。", "• 付款方式为银行转账，审核通过后会通过邮件发送账户信息。", "• 审核通过并确认付款后，页面上线。", "• 如需修改资料或要求删除页面，请联系下方联系方式。"]], ["消息隐私", ["消息仅用于传递和翻译客户与企业之间的联系。我们不出售数据。请参阅隐私政策。"]], ["坦诚回答", ["Hachi Find 是新服务吗？是的，目前处于启动阶段，因此不展示夸大的使用数据。", "需要会其他语言吗？不需要，您用日语接收和回复。", "有月费吗？基础方案没有。今后可能推出展示更突出的方案，并为企业提供明确价值。"]]], "btn_reg": "登记我的企业"},
 contact:{title:"联系我们",sub:"可通过邮箱、电话或 WhatsApp 联系。",s:[
  ["联系方式",["问题、建议、个人信息相关请求或内容举报，请使用以下任一渠道。"]],
  ["商家",["登记公司、选择套餐或咨询付款，请使用商家登记页面或通过 WhatsApp 联系。"]]],btn_mail:"发送邮件",btn_wa:"WhatsApp 联系",btn_tel:"拨打电话"},
 terms:{title:"使用条款",sub:"使用 Hachi Find 的简单规则。",s:[
  ["1. 关于本条款",["使用 Hachi Find 即表示您同意本条款。如不同意，请勿使用本网站。条款可能更新，最后更新日期显示在本页。"]],
  ["2. 服务内容",["Hachi Find 汇集商家信息并帮助您联系商家。我们不是用户与商家之间合同、付款或服务的当事方，也不保证所列服务的质量、价格或可用性。"]],
  ["3. 账户与正当使用",["• 请提供真实信息并妥善保管密码。","• 不得发布违法、冒犯、误导或侵犯他人权利的内容。","• 不得入侵、使网站过载或自动抓取内容。","违反规则的内容可能被删除，账户可能被停用。"]],
  ["4. 刊登商家",["商家须对提交的数据、照片和文字的真实性负责，并保证有权使用。所有登记都需经我们团队审核后才会显示，我们可拒绝或删除刊登。"]],
  ["5. 套餐与付款",["基础套餐无月费。其他套餐及一次性注册费（所有套餐均为 11,000 日元，含税）显示在商家登记页面。付款方式为银行转账，收款信息在注册后立即显示，确认到账后开通套餐。价格如有调整，将在收费前通知。"]],
  ["6. 行程、活动与地图",["行程、提示和活动日历仅为建议。日期、时间和价格可能变化，出行前请以官方信息为准。地图使用 OpenStreetMap 和 Google 地图的数据。"]],
  ["7. 评论",["商家页面的评论为公开内容，由发布者负责。请尊重他人，不要发布他人的个人信息。"]],
  ["8. 责任限制",["在法律允许的范围内，Hachi Find 对使用网站或用户与商家之间交易造成的损失不承担责任。网站可能因维护或故障暂时无法使用。"]],
  ["9. 适用法律",["本条款适用日本法律，争议由日本有管辖权的法院处理。"]],
  ["10. 商业信息（特定商取引法に基づく表記）",["服务：Hachi Find ／ 负责人：{owner} ／ 电话：{phone} ／ 邮箱：{mail} ／ 地址：{addr}。价格：见商家登记页面。付款方式：银行转账。开通时间：确认到账后。取消：请在合约期开始前通过上述邮箱或电话提出。"]]]},
 privacy:{title:"隐私政策",sub:"我们如何保护您的个人信息。",s:[
  ["1. 责任人",["个人信息的管理责任人为 {owner}（联系方式见本页底部）。我们遵守日本《个人信息保护法》（APPI）。"]],
  ["2. 收集的信息",["• 账户：姓名、邮箱，以及您选择提供的电话。","• 网站使用：匿名的访问和点击统计（Google Analytics），不投放广告。","• 商家：您填写的名称、类别、地点、说明、标志、照片、地址、社交链接和联系渠道。","• 使用情况：行程、行程地点、点赞、评论和页面访问次数。","• 您的设备上：所选语言和登录状态，保存在浏览器本地存储中。"]],
  ["3. 使用目的",["用于创建账户、展示商家、通过AI翻译并转发客户与商家之间的消息、保存行程与进度、防止滥用和改进网站。我们不会出售您的数据。发送消息时，您的姓名、语言和联系方式会共享给所选商家。登录状态下，对话会保存在您的账户（消息）和商家的账户中。"]],
  ["4. 共享对象",["• Supabase：数据库与登录。","• Vercel：网站托管。","• Google 地图与 OpenStreetMap：商家页面和行程中的地图；打开地图时，您的浏览器会连接这些服务。","• 发给商家的消息会送达该商家。商家发布的信息和评论是公开的。"]],
  ["5. 保存期限",["账户或刊登有效期间，以及履行法律义务所需的期间内保存。您可随时请求删除。"]],
  ["6. 您的权利",["您可以请求查看、更正、停止使用或删除个人信息。请写信至联系邮箱，我们确认身份后会尽快答复。"]],
  ["7. 安全",["我们使用安全连接（HTTPS）和数据库访问规则，使每个人只能看到应看的内容。没有系统是绝对安全的；如发生重大事件，我们会通知受影响的人。"]],
  ["8. 儿童",["本网站不面向 13 岁以下儿童，我们不会故意收集其信息。"]],
  ["9. 变更",["我们可能更新本政策，最后更新日期显示在页面末尾。"]]]},
 },
es:{
 owner_t:"Responsable del sitio",o_name:"Responsable",o_phone:"Teléfono",o_mail:"Correo",o_addr:"Dirección",o_addr_v:"Se facilita a petición por el correo o teléfono indicados.",o_upd:"Última actualización",
 about:{title:"Sobre Hachi Find",sub:"Empresas y servicios en Japón, en tu idioma.",s:[
  ["Qué es",["Hachi Find reúne empresas y proveedores de servicios en Japón en portugués, inglés, japonés, chino y español. Buscas por servicio y zona, envías un mensaje en tu idioma y el pedido llega traducido a la empresa.","También ofrecemos itinerarios de viaje personalizados, con mapa de lugares y un calendario de eventos de todo Japón."]],
  ["Para quién es",["• Personas que viven o están de visita en Japón y necesitan electricista, traductor, inmobiliaria, restaurante, supermercado y más.","• Empresas que quieren que las encuentren clientes de varias nacionalidades.","• Viajeros que quieren un itinerario sin complicaciones."]],
  ["Cómo nos sostenemos",["El plan básico para empresas no tiene mensualidad. Los planes con más visibilidad son de pago y los precios aparecen en la página de registro de empresas. La búsqueda y los itinerarios son gratis para los usuarios."]],
  ["Importante",["Hachi Find es una plataforma de presentación y contacto: no somos parte de los servicios acordados entre tú y las empresas. Los itinerarios son sugerencias basadas en reglas y pueden cambiar; confirma horarios, precios y eventos antes de ir. El sitio está en fase de lanzamiento y mejora cada semana."]]]},
 biz:{"title": "Para empresas", "sub": "Recibe consultas de clientes extranjeros, sin barrera de idioma.", "s": [["Cómo funciona", ["• El cliente escribe en la página de tu empresa, en su idioma.", "• El mensaje se traduce y resume al japonés con ayuda de IA.", "• Recibes un aviso con un enlace seguro a la conversación y respondes ahí, en japonés, como ya lo haces.", "• El cliente recibe tu respuesta traducida a su idioma."]], ["Condición para socios fundadores", ["Estamos en fase de lanzamiento y abrimos plazas para empresas socias fundadoras. La cuota de registro es de ¥11.000 (impuestos incluidos), pagada una sola vez, sin mensualidad. Condición válida hasta el 31 de marzo de 2027.", "Los socios fundadores reciben: insignia de socio fundador, ayuda con el registro, prioridad de visualización en su categoría y región al lanzamiento e informe de visitas y mensajes.", "No prometemos un número de clientes o pedidos: Hachi Find pone tu empresa delante de quien busca y traduce la conversación."]], ["Después del registro", ["• Cada registro lo revisa manualmente nuestro equipo antes de publicarse.", "• El pago es por transferencia bancaria; los datos se envían por correo tras la aprobación.", "• Tu página se publica tras la aprobación y la confirmación del pago.", "• Para cambiar datos o pedir la baja de la página, escribe al contacto de abajo."]], ["Privacidad de los mensajes", ["Los mensajes se usan solo para entregar y traducir el contacto entre cliente y empresa. No vendemos datos. Consulta la Política de privacidad."]], ["Respuestas sinceras", ["¿Hachi Find es nuevo? Sí, estamos en fase de lanzamiento, por eso no mostramos cifras de uso infladas.", "¿Necesito otro idioma? No, recibes y respondes en japonés.", "¿Hay mensualidad? No en el plan básico. Podrían llegar planes de mayor visibilidad, con valor claro para la empresa."]]], "btn_reg": "Registrar mi empresa"},
 contact:{title:"Contacto",sub:"Escríbenos por correo, teléfono o WhatsApp.",s:[
  ["Hablemos",["Dudas, sugerencias, solicitudes sobre tus datos personales o denuncias de contenido: usa cualquiera de los canales de abajo."]],
  ["Empresas",["Para registrar tu empresa, elegir un plan o consultar sobre el pago, usa la página de registro de empresas o escríbenos por WhatsApp."]]],btn_mail:"Enviar correo",btn_wa:"Hablar por WhatsApp",btn_tel:"Llamar"},
 terms:{title:"Términos de uso",sub:"Reglas simples para usar Hachi Find.",s:[
  ["1. Sobre estos términos",["Al usar Hachi Find aceptas estos términos. Si no estás de acuerdo, no uses el sitio. Podemos actualizarlos; la fecha de la última actualización aparece en esta página."]],
  ["2. El servicio",["Hachi Find reúne información de empresas y te ayuda a contactarlas. No somos parte de los contratos, pagos o servicios acordados entre usuarios y empresas, y no garantizamos la calidad, el precio ni la disponibilidad de ningún servicio anunciado."]],
  ["3. Cuenta y uso correcto",["• Da información veraz y protege tu contraseña.","• No publiques contenido ilegal, ofensivo, engañoso o que viole derechos de otras personas.","• No intentes hackear, sobrecargar ni copiar el sitio de forma automática.","Podemos eliminar contenido y suspender cuentas que incumplan estas reglas."]],
  ["4. Empresas anunciantes",["La empresa es responsable de la veracidad de los datos, fotos y textos que registra y declara tener derecho a usarlos. Todo registro es revisado por nuestro equipo antes de aparecer y podemos rechazar o eliminar anuncios."]],
  ["5. Planes y pago",["El plan básico no tiene mensualidad. Los demás planes y la cuota de alta única (¥11.000 en todos los planes, impuestos incluidos) figuran en la página de registro de empresas. El pago es por transferencia bancaria, con los datos mostrados justo después del registro, y el plan se activa tras la confirmación. Cualquier cambio de precio se avisará antes del cobro."]],
  ["6. Itinerarios, eventos y mapas",["Los itinerarios, consejos y el calendario de eventos son sugerencias. Fechas, horarios y precios pueden cambiar. Confirma siempre en fuentes oficiales antes de viajar. Los mapas usan datos de OpenStreetMap y Google Maps."]],
  ["7. Comentarios",["Los comentarios en las páginas de empresas son públicos y responsabilidad de quien los escribe. Sé respetuoso y no publiques datos personales de terceros."]],
  ["8. Límite de responsabilidad",["En la medida permitida por la ley, Hachi Find no responde por daños derivados del uso del sitio ni de acuerdos entre usuarios y empresas. El sitio puede no estar disponible por mantenimiento o fallos."]],
  ["9. Ley aplicable",["Estos términos se rigen por las leyes de Japón. Cualquier disputa se llevará ante el tribunal competente en Japón."]],
  ["10. Información comercial (特定商取引法に基づく表記)",["Servicio: Hachi Find · Responsable: {owner} · Teléfono: {phone} · Correo: {mail} · Dirección: {addr}. Precio: según la página de registro de empresas. Pago: transferencia bancaria. Plazo: el plan se activa tras confirmar el pago. Cancelación: solicítala por el correo o teléfono indicados antes de que empiece el periodo contratado."]]]},
 privacy:{title:"Política de privacidad",sub:"Cómo cuidamos tus datos personales.",s:[
  ["1. Responsable",["El responsable del tratamiento de datos es {owner} (contacto al final de la página). Seguimos la Ley de Protección de Información Personal de Japón (APPI)."]],
  ["2. Datos que recopilamos",["• Cuenta: nombre, correo y, si lo facilitas, teléfono.","• Uso del sitio: estadísticas anónimas de visitas y clics (Google Analytics), sin publicidad.","• Empresas: nombre, categoría, ubicación, descripción, logo, fotos, dirección, redes sociales y canales de contacto que registres.","• Uso: itinerarios, puntos de viaje, me gusta, comentarios y contador de visitas de las páginas.","• En tu dispositivo: idioma elegido y sesión, guardados en el almacenamiento local del navegador."]],
  ["3. Para qué los usamos",["Para crear tu cuenta, mostrar empresas, reenviar mensajes, guardar tus itinerarios y progreso, evitar abusos y mejorar el sitio. No vendemos tus datos. Al enviar un mensaje, tu nombre, idioma y contacto se comparten con la empresa elegida. Si has iniciado sesión, la conversación se guarda en tu cuenta (Mensajes) y en la de la empresa."]],
  ["4. Con quién los compartimos",["• Supabase: base de datos e inicio de sesión.","• Vercel: alojamiento del sitio.","• Google Maps y OpenStreetMap: mapas en las páginas de empresas y en los itinerarios; al abrir un mapa, tu navegador se conecta a estos servicios.","• Los mensajes enviados a una empresa se entregan a esa empresa. Los datos publicados por empresas y los comentarios son públicos."]],
  ["5. Cuánto tiempo",["Guardamos los datos mientras la cuenta o el anuncio estén activos y el tiempo necesario para cumplir obligaciones legales. Puedes pedir su eliminación en cualquier momento."]],
  ["6. Tus derechos",["Puedes pedir ver, corregir, dejar de usar o eliminar tus datos personales. Escribe al correo de contacto y responderemos lo antes posible tras confirmar tu identidad."]],
  ["7. Seguridad",["Usamos conexión segura (HTTPS) y reglas de acceso en la base de datos para que cada persona vea solo lo que le corresponde. Ningún sistema es 100% seguro; si ocurre un incidente relevante, avisaremos a las personas afectadas."]],
  ["8. Menores",["El sitio no está dirigido a menores de 13 años y no recopilamos sus datos a propósito."]],
  ["9. Cambios",["Podemos actualizar esta política. La fecha de la última actualización aparece al final de la página."]]]},
 }
};
function renderDoc(key){
  const lang=window.__lang,D=PG[lang]||PG.en,P=D[key],B=PG[lang]||PG.en;
  document.title=P.title+" · Hachi Find";
  let h='<h1>'+esc(P.title)+'</h1><p class="doc-sub">'+esc(P.sub)+'</p>';
  const fill=t=>t.replace("{owner}",SITE.owner).replace("{phone}",SITE.phone).replace("{mail}",SITE.email).replace("{addr}",(lang==="ja"||lang==="zh")?SITE.addr_ja:SITE.addr);
  P.s.forEach(sec=>{
    h+='<section class="doc-s"><h2>'+esc(sec[0])+'</h2>';
    let ul=[];
    const flush=()=>{if(ul.length){h+='<ul>'+ul.map(x=>'<li>'+esc(fill(x))+'</li>').join("")+'</ul>';ul=[]}};
    sec[1].forEach(p=>{if(p.startsWith("• ")||p.startsWith("・"))ul.push(p.slice(1).trim());else{flush();h+='<p>'+esc(fill(p))+'</p>'}});
    flush();h+='</section>';
  });
  if(key==="biz"){h+='<div class="doc-cta"><a class="btn" href="empresa.html">'+esc(P.btn_reg)+' →</a></div>'}
  if(key==="contact"){
    h+='<div class="doc-cta"><a class="btn" href="mailto:'+esc(SITE.email)+'">✉️ '+esc(P.btn_mail)+'</a><a class="btn wa" href="https://wa.me/'+SITE.wa+'" target="_blank" rel="noopener">💬 '+esc(P.btn_wa)+'</a><a class="btn ghost" href="tel:'+SITE.phone.replace(/-/g,"")+'">📞 '+esc(P.btn_tel)+'</a></div>';
  }
  h+='<section class="doc-own"><h2>'+esc(B.owner_t)+'</h2><img class="own-ph" src="/img/caio.jpg" alt="'+esc(SITE.owner)+'" width="96" height="110" loading="lazy"><dl><dt>'+esc(B.o_name)+'</dt><dd>'+esc(SITE.owner)+'</dd><dt>'+esc(B.o_phone)+'</dt><dd><a href="tel:'+esc(SITE.phone.replace(/-/g,""))+'">'+esc(SITE.phone)+'</a></dd><dt>'+esc(B.o_mail)+'</dt><dd><a href="mailto:'+esc(SITE.email)+'">'+esc(SITE.email)+'</a></dd><dt>'+esc(B.o_addr)+'</dt><dd>'+esc((lang==="ja"||lang==="zh")?SITE.addr_ja:SITE.addr)+'</dd></dl></section>';
  h+='<p class="doc-upd">'+esc(B.o_upd)+': '+SITE.updated+'</p>';
  document.getElementById("doc").innerHTML=h;
}
