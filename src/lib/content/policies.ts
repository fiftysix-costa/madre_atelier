import { siteConfig } from "@/config/site";
import type { TextBlock } from "./types";

const { email, whatsapp, whatsappUrl } = siteConfig.contact;

const mailLink = { text: email, href: `mailto:${email}` };
const whatsappLink = { text: whatsapp, href: whatsappUrl };

export const producaoEntrega: TextBlock = {
  type: "text",
  id: "producao-e-entrega",
  title: "Produção e entrega",
  paragraphs: [
    [
      "Somos um ateliê totalmente handmade, ou seja, nossas peças são confeccionadas à mão e sob demanda. Cada pedido passa por um processo artesanal, assegurando qualidade e exclusividade, sendo assim nosso prazo de produção é de 15 a 25 dias úteis, dependendo de cada peça.",
    ],
    [
      "Logo depois da confirmação de pagamento, o período de produção tem início conforme o prazo estipulado. Após o pedido finalizado e despachado, enviaremos um e-mail com o código de rastreamento, para que você possa acompanhar a sua entrega.",
    ],
  ],
};

export const trocaDevolucao: TextBlock = {
  type: "text",
  id: "troca-e-devolucao",
  title: "Troca e devolução",
  paragraphs: [
    [
      "Devoluções serão aceitas em até 7 dias após o recebimento do pedido. A peça deverá estar nas mesmas condições em que foi entregue, sem sinais de uso e acompanhada da embalagem original. O reembolso será realizado em até 30 dias após o recebimento do produto pelo ateliê.",
    ],
    [
      "Trocas motivadas por defeito poderão ser solicitadas em até 30 dias após o recebimento do produto.",
    ],
    [
      "Para trocas de tamanho, cor ou modelo, a solicitação deverá ser feita em até 15 dias após o recebimento da peça. Nesses casos, os custos de transporte serão de responsabilidade do cliente. O produto também deverá estar nas mesmas condições em que foi entregue e acompanhado da embalagem original.",
    ],
    [
      "O prazo de garantia contra eventuais defeitos é de até 60 dias após o recebimento do produto.",
    ],
    ["Em qualquer uma dessas situações, envie um e-mail para ", mailLink, "."],
  ],
};

export const prazos: TextBlock = {
  type: "text",
  id: "prazos",
  title: "Prazos",
  paragraphs: [
    [
      "A MADRE é um ateliê de produção artesanal. Todas as peças são confeccionadas à mão e sob demanda, passando pelo mesmo processo de modelagem, corte, costura e acabamento realizado em nosso ateliê.",
    ],
    [
      "Por esse motivo, nosso prazo de produção é de 15 a 25 dias úteis, podendo variar de acordo com a complexidade de cada peça. Esse período começa a ser contado após a confirmação do pagamento.",
    ],
    [
      "Quando o pedido estiver finalizado e for despachado, você receberá por e-mail o código de rastreamento para acompanhar a entrega.",
    ],
  ],
};

export const sobMedida: TextBlock = {
  type: "text",
  id: "sob-medida",
  title: "Sob medida",
  paragraphs: [
    [
      "Para uma melhor experiência, também contamos com o serviço sob medida, onde o cliente pode ajustar nossos modelos nas suas medidas.",
    ],
    [
      "Peças produzidas sob medida não poderão ser trocadas ou devolvidas, e terão o adicional de 20% do valor original da peça.",
    ],
    [
      "Se esse for o caso, é necessário que você encaminhe um e-mail para ",
      mailLink,
      " ou entre em contato por WhatsApp pelo número ",
      whatsappLink,
      ".",
    ],
  ],
};
