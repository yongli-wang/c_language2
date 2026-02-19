package com.cl.service;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.ExamrecordEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.ExamrecordView;


/**
 * 考试记录
 *
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface ExamrecordService extends IService<ExamrecordEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<ExamrecordView> selectListView(QueryWrapper<ExamrecordEntity> wrapper);
   	
   	ExamrecordView selectView(@Param("ew") QueryWrapper<ExamrecordEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,QueryWrapper<ExamrecordEntity> wrapper);
   	
    PageUtils queryPageGroupBy(Map<String, Object> params,QueryWrapper<ExamrecordEntity> wrapper);

    PageUtils queryPageOptionsNum(Map<String, Object> params,QueryWrapper<ExamrecordEntity> wrapper);

}

