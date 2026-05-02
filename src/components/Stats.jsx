const Stats =() => {
 
  return (
    <div className="bg-purple-600 py-10">
      <div className="w-full grid grid-cols-1 md:grid-cols-3 text-center text-white gap-8">
        
  
        <div>
          <h2 className="text-3xl font-bold">50K+</h2>
          <p className="text-sm opacity-80">Active Users</p>
        </div>

        <div className="border-y md:border-y-0 md:border-x border-white/30">
          <h2 className="text-3xl font-bold">200+</h2>
          <p className="text-sm opacity-80">Premium Tools</p>
        </div>


        <div>
          <h2 className="text-3xl font-bold">4.9</h2>
          <p className="text-sm opacity-80">Rating</p>
        </div>

      </div>
    </div>
  );
};
export default Stats;