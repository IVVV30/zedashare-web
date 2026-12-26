// 依標點切成小段，配合 .seg（global.css）換行時不從詞中間斷開
export const parts = (t: string) => t.match(/[^，。？！；：]+[，。？！；：]?/g) ?? [t];
