import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Scissors, 
  User, 
  Sparkles, 
  Clock, 
  Trash2,
  X,
  CheckCircle2
} from 'lucide-react';
import { Combo, ComboStatus } from '../types';

interface ComboManagementProps {
  combos: Combo[];
  onSaveCombo: (combo: Combo) => void;
  onDeleteCombo: (id: string) => void;
  onUseSession: (combo: Combo) => void;
}

export const ComboManagement: React.FC<ComboManagementProps> = ({ 
  combos, 
  onSaveCombo, 
  onDeleteCombo, 
  onUseSession 
}) => {
  const [activeTab, setActiveTab] = useState<ComboStatus>('ATIVO');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCombo, setNewCombo] = useState({
    clientName: '',
    comboName: '',
    totalSessions: 4,
    price: '',
    purchaseDate: new Date().toISOString().split('T')[0]
  });

  const filteredCombos = combos.filter(c => {
    const matchesTab = c.status === activeTab;
    const matchesSearch = (c.clientName || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleAddCombo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCombo.clientName || !newCombo.comboName || !newCombo.price) return;

    const combo: Combo = {
      id: Math.random().toString(36).substring(2, 11),
      clientName: newCombo.clientName.toUpperCase(),
      comboName: newCombo.comboName.toUpperCase(),
      totalSessions: Number(newCombo.totalSessions),
      usedSessions: 0,
      price: Number(newCombo.price),
      purchaseDate: newCombo.purchaseDate,
      status: 'ATIVO',
      history: []
    };

    onSaveCombo(combo);
    setIsModalOpen(false);
    setNewCombo({
      clientName: '',
      comboName: '',
      totalSessions: 4,
      price: '',
      purchaseDate: new Date().toISOString().split('T')[0]
    });
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header with Title and New Button */}
      <div className="flex justify-between items-center px-1">
        <h2 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">GESTÃO DE COMBOS</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-[#0088cc] hover:bg-[#0077bb] text-white px-5 py-2.5 rounded-2xl font-black text-[10px] transition-all shadow-lg active:scale-95 uppercase tracking-widest"
        >
          <User className="w-4 h-4" />
          <Plus className="w-3 h-3 -ml-2" />
          NOVO COMBO
        </button>
      </div>

      {/* Tabs */}
      <div className="flex p-1 bg-[#0f172a]/50 rounded-[24px] border border-white/5 mx-1">
        <button
          onClick={() => setActiveTab('ATIVO')}
          className={`flex-1 py-4 rounded-[20px] font-black text-[11px] transition-all tracking-widest ${
            activeTab === 'ATIVO' 
            ? 'bg-[#0088cc] text-white shadow-xl' 
            : 'text-slate-500'
          }`}
        >
          EM ABERTO
        </button>
        <button
          onClick={() => setActiveTab('FINALIZADO')}
          className={`flex-1 py-4 rounded-[20px] font-black text-[11px] transition-all tracking-widest ${
            activeTab === 'FINALIZADO' 
            ? 'bg-[#0088cc] text-white shadow-xl' 
            : 'text-slate-500'
          }`}
        >
          FINALIZADOS
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mx-1">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
        <input
          type="text"
          placeholder="BUSCAR CLIENTE..."
          className="w-full bg-[#0f172a]/40 border border-white/5 rounded-[32px] py-6 pl-16 pr-6 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-[#0088cc]/50 transition-all font-black tracking-widest"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Combo Cards */}
      <div className="space-y-6 px-1">
        {filteredCombos.map(combo => (
          <div 
            key={combo.id}
            className="bg-[#0f172a]/60 border border-white/5 rounded-[48px] p-8 space-y-6 relative overflow-hidden backdrop-blur-xl transition-all hover:bg-[#0f172a]/80"
          >
            {/* Card Header */}
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 bg-slate-950/80 rounded-3xl flex items-center justify-center text-[#0088cc] border border-white/5">
                  <User size={28} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-black text-white uppercase tracking-tight">
                    {combo.clientName}
                  </h3>
                  <p className="text-[#00ccff] text-[11px] font-black uppercase tracking-widest">
                    {combo.comboName}
                  </p>
                  <p className="text-slate-500 text-[9px] font-bold uppercase tracking-widest">
                    {formatDate(combo.purchaseDate)} - VALOR: R$ {combo.price.toFixed(2)}
                  </p>
                </div>
              </div>
              <button
                 onClick={() => {
                   if(confirm('DESEJA EXCLUIR ESTE COMBO?')) onDeleteCombo(combo.id);
                 }}
                 className="p-2 text-slate-700 hover:text-rose-500 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
              </button>
            </div>

            {/* Progress Section */}
            <div className="space-y-3">
              <div className="flex justify-between items-end px-1">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.15em]">PROGRESSO DO COMBO</span>
                <span className="text-[11px] font-black text-[#00ffbb] uppercase tracking-widest">
                  {combo.usedSessions} / {combo.totalSessions} {combo.comboName.includes('CORTE') ? 'CORTES' : 'SESSÕES'}
                </span>
              </div>
              <div className="h-2.5 bg-slate-950 rounded-full overflow-hidden border border-white/5">
                <div 
                  className={`h-full transition-all duration-700 rounded-full ${
                    combo.status === 'ATIVO' ? 'bg-[#00ffbb]' : 'bg-slate-700'
                  }`}
                  style={{ width: `${(combo.usedSessions / combo.totalSessions) * 100}%` }}
                />
              </div>
            </div>

            {/* Action Area */}
            <div className="flex gap-4">
              <div className="flex-1 bg-slate-950/50 border border-white/5 rounded-[32px] p-5 space-y-2">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest pl-1">RESTANTES</span>
                <p className="text-2xl font-black text-white pl-1">{combo.totalSessions - combo.usedSessions}</p>
              </div>
              
              <button
                onClick={() => onUseSession(combo)}
                disabled={combo.status === 'FINALIZADO'}
                className={`flex-[1.5] rounded-[32px] font-black text-[11px] tracking-[0.2em] transition-all flex items-center justify-center gap-3 border ${
                  combo.status === 'ATIVO'
                  ? 'border-[#00ffbb]/30 bg-[#00ffbb]/5 text-[#00ffbb] hover:bg-[#00ffbb]/10 shadow-lg active:scale-95'
                  : 'bg-slate-900 text-slate-700 cursor-not-allowed border-white/5'
                }`}
              >
                <Scissors className="w-5 h-5" />
                {combo.status === 'ATIVO' ? 'USAR CORTE' : 'FINALIZADO'}
              </button>
            </div>

            {/* History Mini-card Footer */}
            <div className="pt-6 border-t border-white/5 space-y-4">
              <div className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em]">ÚLTIMOS USOS</div>
              
              {combo.history && combo.history.length > 0 ? (
                <div className="space-y-3">
                  {combo.history.slice(-3).reverse().map((use, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <Clock className="w-3.5 h-3.5 text-slate-700" />
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{formatDate(use.date)}</span>
                      </div>
                      <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">
                        {combo.comboName.includes('CORTE') ? 'CORTE' : 'SESSÃO'} Nº {combo.usedSessions - idx}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-[9px] text-slate-800 font-black uppercase tracking-widest italic text-center py-2">NENHUM USO REGISTRADO</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredCombos.length === 0 && (
         <div className="flex flex-col items-center justify-center py-24 opacity-20 mx-1">
           <Clock className="w-16 h-16 mb-6" />
           <p className="text-[10px] font-black uppercase tracking-widest">SEM REGISTROS</p>
         </div>
      )}

      {/* New Combo Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/95 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-[#0f172a] w-full max-w-md rounded-[48px] border border-white/10 overflow-hidden shadow-2xl">
            <div className="p-8 border-b border-white/5 flex justify-between items-center bg-slate-950/20">
              <h2 className="text-xl font-black text-white flex items-center gap-4 uppercase tracking-tighter">
                <Sparkles className="text-[#0088cc] w-6 h-6" />
                NOVO COMBO
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-3 bg-slate-900 text-slate-500 rounded-full hover:bg-slate-800 hover:text-white transition-all active:scale-75"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleAddCombo} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">CLIENTE</label>
                <div className="relative">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 w-5 h-5" />
                  <input
                    required
                    type="text"
                    className="w-full bg-slate-950 border border-slate-800 rounded-[28px] py-5 pl-14 pr-6 text-white placeholder:text-slate-700 focus:border-[#0088cc] transition-all font-black uppercase text-sm"
                    placeholder="NOME DO CLIENTE"
                    value={newCombo.clientName}
                    onChange={(e) => setNewCombo({...newCombo, clientName: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">NOME DO COMBO</label>
                <div className="relative">
                  <Scissors className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 w-5 h-5" />
                  <input
                    required
                    type="text"
                    className="w-full bg-slate-950 border border-slate-800 rounded-[28px] py-5 pl-14 pr-6 text-white placeholder:text-slate-700 focus:border-[#0088cc] transition-all font-black uppercase text-sm"
                    placeholder="EX: 4 CORTES"
                    value={newCombo.comboName}
                    onChange={(e) => setNewCombo({...newCombo, comboName: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">VALOR R$</label>
                  <input
                    required
                    type="number"
                    step="0.01"
                    className="w-full bg-slate-950 border border-slate-800 rounded-[28px] py-5 px-6 text-white focus:border-[#0088cc] transition-all font-black"
                    value={newCombo.price}
                    onChange={(e) => setNewCombo({...newCombo, price: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">DATA</label>
                  <input
                    required
                    type="date"
                    className="w-full bg-slate-950 border border-slate-800 rounded-[28px] py-5 px-6 text-white focus:border-[#0088cc] transition-all font-black text-xs"
                    value={newCombo.purchaseDate}
                    onChange={(e) => setNewCombo({...newCombo, purchaseDate: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">TOTAL DE SESSÕES</label>
                <div className="grid grid-cols-4 gap-2 px-1">
                  {[2, 4, 5, 10].map(val => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setNewCombo({...newCombo, totalSessions: val})}
                      className={`py-4 rounded-2xl font-black transition-all text-xs ${
                        newCombo.totalSessions === val 
                        ? 'bg-[#0088cc] text-white shadow-lg scale-105' 
                        : 'bg-slate-950 text-slate-600 border border-white/5 hover:border-white/20'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#0088cc] hover:bg-[#0077bb] text-white py-6 rounded-[32px] font-black text-[13px] tracking-[0.2em] transition-all shadow-xl shadow-[#0088cc]/20 mt-4 active:scale-95 flex items-center justify-center gap-3"
              >
                CADASTRAR COMBO
                <CheckCircle2 className="w-6 h-6" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
